import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const LIB_MAP = {
  'func-compute': { file: 'funcCompute.ts', dir: 'FuncCompute', sty: 'fastcalc' },
  'geo-compute': { file: 'geoCompute.ts', dir: 'GeoCompute', sty: 'fastgeo' },
  'graph-compute': { file: 'graphCompute.ts', dir: 'GraphCompute', sty: 'fastgraph' },
  'linalg-compute': { file: 'linAlgCompute.ts', dir: 'LinAlgCompute', sty: 'fastlinalg' },
  'prob-compute': { file: 'probCompute.ts', dir: 'ProbCompute', sty: 'fastprob' },
  'seq-compute': { file: 'seqCompute.ts', dir: 'SeqCompute', sty: 'fastseq' },
  'set-compute': { file: 'setCompute.ts', dir: 'SetCompute', sty: 'fastset' },
  'stat-compute': { file: 'statCompute.ts', dir: 'StatCompute', sty: 'faststats' },
  'trig-compute': { file: 'trigCompute.ts', dir: 'TrigCompute', sty: 'fasttrig' },
};

const args = process.argv.slice(2);
const strictMode = args.includes('--strict');
const pkgId = args.find((a) => !a.startsWith('-')) || 'func-compute';
const meta = LIB_MAP[pkgId];
if (!meta) {
  console.error('Unknown packageId:', pkgId);
  process.exit(1);
}

const rootDir = path.resolve(import.meta.dirname, '..', '..');
const libPath = path.resolve(import.meta.dirname, '..', 'src', 'data', 'libraries', meta.file);
const raw = fs.readFileSync(libPath, 'utf8');
const eqIdx = raw.indexOf('= {');
const lib = JSON.parse(raw.slice(eqIdx + 2, raw.lastIndexOf('}') + 1));

const pubGroups = lib.majorGroups.find((g) => g.scope === 'public')?.groups || [];
const cmds = pubGroups.flatMap((g) => g.commands);

if (!strictMode) {
  let okImg = 0;
  let okEmpty = 0;
  const failed = [];

  for (const c of cmds) {
    const res = await fetch('http://localhost:3000/api/compile-latex', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ packageId: pkgId, code: c.exampleCode }),
    });
    const data = await res.json();
    if (data.ok && !data.emptyOutput) {
      okImg++;
    } else if (data.ok && data.emptyOutput) {
      okEmpty++;
    } else {
      failed.push({ name: c.name, error: (data.error || '').split(/\r?\n/).slice(0, 3).join(' | ') });
    }
  }

  console.log(`[${pkgId}] total=${cmds.length} | ok_img=${okImg} | ok_empty=${okEmpty} | failed=${failed.length}`);
  if (failed.length > 0) {
    for (const f of failed) {
      console.log(`  FAIL ${f.name}: ${f.error}`);
    }
    process.exit(1);
  }
} else {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), `texatlas-strict-${pkgId}-`));
  const texinputs = [
    path.join(rootDir, meta.dir, 'src'),
    path.join(rootDir, meta.dir, 'drivers'),
    '',
  ].join(';');
  const UNDEFINED_WHITELIST = new Set(['\\GeoIfDefined']);
  const failed = [];
  let passed = 0;

  try {
    for (let i = 0; i < cmds.length; i++) {
      const c = cmds[i];
      const job = `strict_${i}`;
      const texPath = path.join(tmpDir, `${job}.tex`);
      const pdfPath = path.join(tmpDir, `${job}.pdf`);
      const logPath = path.join(tmpDir, `${job}.log`);
      const body = String(c.exampleCode || '')
        .split(/\r?\n/)
        .filter((l) => !/^\s*\\(documentclass|usepackage|RequirePackage)\b/.test(l))
        .join('\n')
        .trim();
      const tex = [
        '\\documentclass[11pt]{article}',
        '\\usepackage[paperwidth=24cm,paperheight=34cm,margin=0.6cm]{geometry}',
        '\\usepackage[T5]{fontenc}',
        '\\usepackage[utf8]{inputenc}',
        '\\usepackage{amsmath,amssymb,booktabs}',
        `\\usepackage[all]{${meta.sty}}`,
        '\\pagestyle{empty}',
        '\\begin{document}',
        body,
        '\\end{document}',
        '',
      ].join('\n');
      fs.writeFileSync(texPath, tex, 'utf8');

      let compileOk = true;
      try {
        execFileSync('pdflatex', ['-interaction=nonstopmode', '-halt-on-error', `-jobname=${job}`, texPath], {
          cwd: tmpDir,
          env: { ...process.env, TEXINPUTS: texinputs },
          stdio: 'pipe',
          timeout: 20000,
        });
      } catch {
        compileOk = false;
      }

      let text = '';
      if (fs.existsSync(pdfPath)) {
        try {
          text = execFileSync('pdftotext', [pdfPath, '-'], { encoding: 'utf8', timeout: 10000 }).trim();
        } catch {
          text = '';
        }
      }
      const log = fs.existsSync(logPath) ? fs.readFileSync(logPath, 'utf8') : '';
      const warnings = log
        .split(/\r?\n/)
        .filter((l) => /Package (fastcalc|fastgeo|fastgeo-draw).*Warning:|user-no-field|user-unknown-payload/i.test(l))
        .slice(0, 2);

      const normText = text.replace(/\s+/g, ' ').trim();
      const flags = [];
      if (!compileOk) flags.push('COMPILE_ERROR');
      if (/\bundefined\b/i.test(normText) && !UNDEFINED_WHITELIST.has(c.name)) flags.push('TEXT_UNDEFINED');
      if (/\bnan\b/i.test(normText)) flags.push('TEXT_NAN');
      if (/\?\?\?/.test(normText)) flags.push('TEXT_???');
      // Detect empty RHS after '=' or ':' (excluding JSON keys and integral expressions)
      if (/[^"]=\s*([.,;)]|$)/.test(normText) && !/\\int|dt\b|dx\b/.test(c.exampleCode)) flags.push('EMPTY_RHS_EQUALS');
      if (/[^"]:\s*([.,;)]|$)/.test(normText) && !/\\CalcJsonEncode/.test(c.name)) flags.push('EMPTY_RHS_COLON');
      if (warnings.length > 0 && !UNDEFINED_WHITELIST.has(c.name)) flags.push('LOG_WARNING');

      if (flags.length > 0) {
        failed.push({ name: c.name, flags, text: normText.slice(0, 90), warn: warnings[0] || '' });
      } else {
        passed++;
      }
    }
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }

  console.log(`[${pkgId}:strict] total=${cmds.length} | passed=${passed} | failed=${failed.length}`);
  if (failed.length > 0) {
    for (const f of failed) {
      console.log(`  FAIL ${f.name} [${f.flags.join(',')}]: txt="${f.text}" ${f.warn ? '| ' + f.warn : ''}`);
    }
    process.exit(1);
  }
}
