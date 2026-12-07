import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { spawn } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { defineConfig, type Plugin } from 'vite';

const CACHE_SCHEMA_VERSION = 'v2';
const MAX_CONCURRENT_COMPILES = 2;

const PACKAGE_MAP: Record<string, { dir: string; sty: string; extraPackages?: string[] }> = {
  'func-compute': { dir: 'FuncCompute', sty: 'fastcalc' },
  'geo-compute': { dir: 'GeoCompute', sty: 'fastgeo' },
  'graph-compute': { dir: 'GraphCompute', sty: 'fastgraph' },
  'linalg-compute': { dir: 'LinAlgCompute', sty: 'fastlinalg' },
  'prob-compute': { dir: 'ProbCompute', sty: 'fastprob' },
  'seq-compute': { dir: 'SeqCompute', sty: 'fastseq' },
  'set-compute': { dir: 'SetCompute', sty: 'fastset' },
  'stat-compute': { dir: 'StatCompute', sty: 'faststats' },
  'trig-compute': { dir: 'TrigCompute', sty: 'fasttrig' },
};

function readJsonBody(req: IncomingMessage): Promise<Record<string, unknown>> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    req.on('data', (c) => chunks.push(Buffer.from(c)));
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw ? JSON.parse(raw) : {});
      } catch (err) {
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res: ServerResponse, status: number, data: unknown) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(data));
}

function extractLatexBody(rawCode: string): string {
  let code = rawCode.trim();
  const docMatch = code.match(/\\begin\{document\}([\s\S]*?)\\end\{document\}/);
  if (docMatch) {
    code = docMatch[1].trim();
  }
  // Remove leading \usepackage / \documentclass lines if user pasted a snippet with them
  code = code
    .split(/\r?\n/)
    .filter((l) => !/^\s*\\(documentclass|usepackage|RequirePackage)\b/.test(l))
    .join('\n')
    .trim();
  return code;
}

interface CompileResult {
  ok: boolean;
  emptyOutput?: boolean;
  imageDataUrl?: string;
  imageDataUrls?: string[];
  message?: string;
  error?: string;
}

const mtimeCache = new Map<string, { ts: number; maxMtime: number }>();

function getPackageMtimeMax(pkgRoot: string): number {
  const now = Date.now();
  const cached = mtimeCache.get(pkgRoot);
  if (cached && now - cached.ts < 2000) {
    return cached.maxMtime;
  }
  let maxMtime = 0;
  for (const sub of ['src', 'drivers']) {
    const dir = path.join(pkgRoot, sub);
    if (!fs.existsSync(dir)) continue;
    try {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        if (!entry.isFile()) continue;
        const st = fs.statSync(path.join(dir, entry.name));
        if (st.mtimeMs > maxMtime) maxMtime = st.mtimeMs;
      }
    } catch {
      // ignore stat errors
    }
  }
  mtimeCache.set(pkgRoot, { ts: now, maxMtime });
  return maxMtime;
}

function runCmdAsync(
  cmd: string,
  args: string[],
  opts: { cwd: string; env?: NodeJS.ProcessEnv; timeout: number },
  signal?: AbortSignal
): Promise<{ code: number | null; stdout: string; stderr: string; aborted?: boolean }> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      resolve({ code: null, stdout: '', stderr: '', aborted: true });
      return;
    }

    const child = spawn(cmd, args, {
      cwd: opts.cwd,
      env: opts.env,
      stdio: ['ignore', 'pipe', 'pipe'],
      windowsHide: true,
    });

    let stdout = '';
    let stderr = '';
    let settled = false;

    const cleanup = () => {
      clearTimeout(timer);
      signal?.removeEventListener('abort', onAbort);
    };

    const killChild = () => {
      try {
        child.kill('SIGTERM');
        setTimeout(() => {
          try {
            if (!child.killed) child.kill('SIGKILL');
          } catch {
            // ignore
          }
        }, 300);
      } catch {
        // ignore
      }
    };

    const onAbort = () => {
      if (settled) return;
      settled = true;
      cleanup();
      killChild();
      resolve({ code: null, stdout, stderr, aborted: true });
    };

    const timer = setTimeout(() => {
      if (settled) return;
      settled = true;
      cleanup();
      killChild();
      reject(new Error(`Lệnh ${cmd} vượt quá thời gian chờ (${opts.timeout}ms).`));
    }, opts.timeout);

    signal?.addEventListener('abort', onAbort, { once: true });

    child.stdout?.on('data', (d) => {
      stdout += d.toString();
    });
    child.stderr?.on('data', (d) => {
      stderr += d.toString();
    });
    child.on('error', (err) => {
      if (settled) return;
      settled = true;
      cleanup();
      reject(err);
    });
    child.on('close', (code) => {
      if (settled) return;
      settled = true;
      cleanup();
      resolve({ code, stdout, stderr });
    });
  });
}

class Semaphore {
  private running = 0;
  private queue: Array<() => void> = [];
  constructor(private readonly max: number) {}

  async run<T>(fn: () => Promise<T>, signal?: AbortSignal): Promise<T> {
    if (signal?.aborted) {
      throw new Error('ABORTED');
    }
    if (this.running >= this.max) {
      await new Promise<void>((resolve, reject) => {
        const onAbort = () => {
          const idx = this.queue.indexOf(wake);
          if (idx >= 0) this.queue.splice(idx, 1);
          reject(new Error('ABORTED'));
        };
        const wake = () => {
          signal?.removeEventListener('abort', onAbort);
          resolve();
        };
        signal?.addEventListener('abort', onAbort, { once: true });
        this.queue.push(wake);
      });
    }
    this.running++;
    try {
      return await fn();
    } finally {
      this.running--;
      const next = this.queue.shift();
      if (next) next();
    }
  }
}

const compileSemaphore = new Semaphore(MAX_CONCURRENT_COMPILES);
const inFlightCompiles = new Map<
  string,
  { promise: Promise<CompileResult>; subscribers: number; controller: AbortController }
>();

async function compileLatexSnippet(
  workspaceRoot: string,
  cacheDir: string,
  packageId: string,
  rawCode: string,
  clientSignal?: AbortSignal
): Promise<CompileResult> {
  const pkg = PACKAGE_MAP[packageId];
  if (!pkg) {
    return { ok: false, error: `Không tìm thấy gói tương ứng với id "${packageId}".` };
  }

  const body = extractLatexBody(rawCode);
  if (!body) {
    return { ok: true, emptyOutput: true, message: 'Đoạn mã ví dụ trống.' };
  }

  const pkgRoot = path.join(workspaceRoot, pkg.dir);
  const pkgMtime = Math.floor(getPackageMtimeMax(pkgRoot));
  const extraPkgKey = (pkg.extraPackages || []).join(',');

  const hash = crypto
    .createHash('sha256')
    .update(`${CACHE_SCHEMA_VERSION}\n${packageId}\n${pkg.sty}\n${extraPkgKey}\n${pkgMtime}\n${body}`)
    .digest('hex')
    .slice(0, 24);
  const cacheFile = path.join(cacheDir, `${hash}.json`);
  if (fs.existsSync(cacheFile)) {
    try {
      return JSON.parse(fs.readFileSync(cacheFile, 'utf8')) as CompileResult;
    } catch {
      // ignore corrupt cache
    }
  }

  let entry = inFlightCompiles.get(hash);
  if (!entry) {
    const controller = new AbortController();
    const promise = compileSemaphore
      .run(async () => {
        const texinputs = [
          pkgRoot,
          path.join(pkgRoot, 'src') + '//',
          path.join(pkgRoot, 'drivers') + '//',
          path.join(pkgRoot, 'support') + '//',
          process.env.TEXINPUTS || '',
        ].join(path.delimiter);

        const extraPkgLines = (pkg.extraPackages || []).map((p) => `\\usepackage{${p}}`);
        const doc = [
          '\\documentclass[11pt]{article}',
          '\\usepackage[paperwidth=24cm,paperheight=34cm,margin=0.6cm]{geometry}',
          '\\usepackage[T5]{fontenc}',
          '\\usepackage[utf8]{inputenc}',
          '\\usepackage{amsmath,amssymb,booktabs}',
          `\\usepackage[all]{${pkg.sty}}`,
          ...extraPkgLines,
          '\\pagestyle{empty}',
          '\\begin{document}',
          body,
          '\\end{document}',
          '',
        ].join('\n');

        const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'texatlas-'));
        try {
          await fs.promises.writeFile(path.join(tmpDir, 'doc.tex'), doc, 'utf8');
          const env = { ...process.env, TEXINPUTS: texinputs };

          const runPdf = await runCmdAsync(
            'pdflatex',
            ['-interaction=nonstopmode', '-halt-on-error', 'doc.tex'],
            { cwd: tmpDir, env, timeout: 25000 },
            controller.signal
          );
          if (runPdf.aborted) {
            return { ok: false, error: 'Đã hủy biên dịch.' };
          }
          if (runPdf.code !== 0) {
            const logPath = path.join(tmpDir, 'doc.log');
            let errText = 'Biên dịch pdflatex thất bại.';
            if (fs.existsSync(logPath)) {
              const lines = (await fs.promises.readFile(logPath, 'utf8')).split(/\r?\n/);
              const idx = lines.findIndex((l) => l.startsWith('!'));
              if (idx >= 0) {
                errText = lines.slice(idx, Math.min(lines.length, idx + 8)).join('\n');
              }
            }
            return { ok: false, error: errText };
          }

          const logPath = path.join(tmpDir, 'doc.log');
          let logText = fs.existsSync(logPath)
            ? await fs.promises.readFile(logPath, 'utf8')
            : '';

          // Run a second pass only if TikZ/LaTeX asks for rerun (e.g., remember picture)
          if (logText.includes('Rerun to get')) {
            const runPdf2 = await runCmdAsync(
              'pdflatex',
              ['-interaction=nonstopmode', '-halt-on-error', 'doc.tex'],
              { cwd: tmpDir, env, timeout: 25000 },
              controller.signal
            );
            if (runPdf2.aborted) {
              return { ok: false, error: 'Đã hủy biên dịch.' };
            }
            if (fs.existsSync(logPath)) {
              logText = await fs.promises.readFile(logPath, 'utf8');
            }
          }

          const pdfPath = path.join(tmpDir, 'doc.pdf');
          let pageCount = 0;
          if (fs.existsSync(pdfPath)) {
            try {
              const info = await runCmdAsync(
                'pdfinfo',
                ['doc.pdf'],
                { cwd: tmpDir, timeout: 5000 },
                controller.signal
              );
              const pm = info.stdout.match(/Pages:\s+(\d+)/);
              pageCount = pm ? Number(pm[1]) : 1;
            } catch {
              pageCount = logText.includes('No pages of output.') ? 0 : 1;
            }
          }

          if (!fs.existsSync(pdfPath) || pageCount === 0 || logText.includes('No pages of output.')) {
            const result: CompileResult = {
              ok: true,
              emptyOutput: true,
              message: 'Lệnh đã thực thi thành công (không xuất nội dung hiển thị ra trang PDF).',
            };
            await fs.promises.mkdir(cacheDir, { recursive: true });
            await fs.promises.writeFile(cacheFile, JSON.stringify(result), 'utf8');
            return result;
          }

          let targetPdf = 'doc.pdf';
          try {
            const crop = await runCmdAsync(
              'pdfcrop',
              ['--margins', '8', 'doc.pdf', 'cropped.pdf'],
              { cwd: tmpDir, timeout: 15000 },
              controller.signal
            );
            if (!crop.aborted && crop.code === 0 && fs.existsSync(path.join(tmpDir, 'cropped.pdf'))) {
              targetPdf = 'cropped.pdf';
            }
          } catch {
            // fallback to doc.pdf
          }

          const ppm = await runCmdAsync(
            'pdftoppm',
            ['-png', '-r', '180', targetPdf, 'out'],
            { cwd: tmpDir, timeout: 15000 },
            controller.signal
          );
          if (ppm.aborted) {
            return { ok: false, error: 'Đã hủy biên dịch.' };
          }

          const pngFiles = (await fs.promises.readdir(tmpDir))
            .filter((f) => /^out-\d+\.png$/.test(f))
            .sort((a, b) => {
              const na = Number(a.match(/\d+/)?.[0] || 0);
              const nb = Number(b.match(/\d+/)?.[0] || 0);
              return na - nb;
            });

          if (pngFiles.length === 0) {
            return { ok: false, error: 'Không thể chuyển PDF sang ảnh PNG bằng pdftoppm.' };
          }

          const imageDataUrls = await Promise.all(
            pngFiles.map(async (f) => {
              const b64 = (await fs.promises.readFile(path.join(tmpDir, f))).toString('base64');
              return `data:image/png;base64,${b64}`;
            })
          );

          const result: CompileResult = {
            ok: true,
            emptyOutput: false,
            imageDataUrl: imageDataUrls[0],
            imageDataUrls,
          };
          await fs.promises.mkdir(cacheDir, { recursive: true });
          await fs.promises.writeFile(cacheFile, JSON.stringify(result), 'utf8');
          return result;
        } finally {
          await fs.promises.rm(tmpDir, { recursive: true, force: true }).catch(() => {});
        }
      }, controller.signal)
      .catch((err) => {
        if (err instanceof Error && err.message === 'ABORTED') {
          return { ok: false, error: 'Đã hủy biên dịch.' };
        }
        return {
          ok: false,
          error: err instanceof Error ? err.message : 'Lỗi máy chủ biên dịch LaTeX.',
        };
      })
      .finally(() => {
        inFlightCompiles.delete(hash);
      });

    entry = { promise, subscribers: 0, controller };
    inFlightCompiles.set(hash, entry);
  }

  entry.subscribers++;
  const onClientAbort = () => {
    if (!entry) return;
    entry.subscribers--;
    if (entry.subscribers <= 0) {
      entry.controller.abort();
      inFlightCompiles.delete(hash);
    }
  };
  clientSignal?.addEventListener('abort', onClientAbort, { once: true });

  try {
    return await entry.promise;
  } finally {
    clientSignal?.removeEventListener('abort', onClientAbort);
  }
}

function texAtlasCompilePlugin(): Plugin {
  const texAtlasRoot = __dirname;
  const workspaceRoot = path.resolve(texAtlasRoot, '..');
  const cacheDir = path.join(texAtlasRoot, '.cache', 'renders');

  const attachMiddleware = (middlewares: { use: (path: string, handler: (req: IncomingMessage, res: ServerResponse, next: () => void) => void) => void }) => {
    middlewares.use('/api/compile-latex', async (req, res, next) => {
      if (req.method !== 'POST') {
        next();
        return;
      }
      const reqAbort = new AbortController();
      req.on('close', () => {
        if (!res.writableEnded) {
          reqAbort.abort();
        }
      });
      try {
        const body = await readJsonBody(req);
        const packageId = typeof body.packageId === 'string' ? body.packageId : '';
        const code = typeof body.code === 'string' ? body.code : '';
        const result = await compileLatexSnippet(
          workspaceRoot,
          cacheDir,
          packageId,
          code,
          reqAbort.signal
        );
        if (!res.writableEnded) {
          sendJson(res, 200, result);
        }
      } catch (err) {
        if (!res.writableEnded) {
          sendJson(res, 500, {
            ok: false,
            error: err instanceof Error ? err.message : 'Lỗi máy chủ biên dịch LaTeX.',
          });
        }
      }
    });
  };

  return {
    name: 'texatlas-latex-compiler',
    configureServer(server) {
      attachMiddleware(server.middlewares);
    },
    configurePreviewServer(server) {
      attachMiddleware(server.middlewares);
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      texAtlasCompilePlugin(),
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, { recursive: true, force: true });
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
