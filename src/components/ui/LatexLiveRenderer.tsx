import { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, RefreshCw } from 'lucide-react';
import { MathRenderer } from './MathRenderer';

interface CompileResult {
  ok: boolean;
  emptyOutput?: boolean;
  imageDataUrl?: string;
  imageDataUrls?: string[];
  message?: string;
  error?: string;
}

const CLIENT_CACHE_MAX = 150;
const clientRenderCache = new Map<string, CompileResult>();

function getCachedRender(key: string): CompileResult | null {
  const hit = clientRenderCache.get(key);
  if (!hit) return null;
  // Refresh LRU order
  clientRenderCache.delete(key);
  clientRenderCache.set(key, hit);
  return hit;
}

function setCachedRender(key: string, value: CompileResult) {
  if (!value.ok) return;
  if (clientRenderCache.has(key)) {
    clientRenderCache.delete(key);
  } else if (clientRenderCache.size >= CLIENT_CACHE_MAX) {
    const oldest = clientRenderCache.keys().next().value;
    if (oldest !== undefined) clientRenderCache.delete(oldest);
  }
  clientRenderCache.set(key, value);
}

interface LatexLiveRendererProps {
  packageId: string;
  code: string;
  isInternal?: boolean;
  immediate?: boolean;
  fallbackLatex?: string;
  macros?: Record<string, string>;
}

export function LatexLiveRenderer({
  packageId,
  code,
  isInternal = false,
  immediate = true,
  fallbackLatex,
  macros = {},
}: LatexLiveRendererProps) {
  const cacheKey = `${packageId}::${code}`;
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<CompileResult | null>(() =>
    isInternal ? null : getCachedRender(cacheKey)
  );
  const [compileNonce, setCompileNonce] = useState(0);

  useEffect(() => {
    if (isInternal) {
      return;
    }

    if (compileNonce === 0) {
      const cached = getCachedRender(cacheKey);
      if (cached) {
        setResult(cached);
        setLoading(false);
        return;
      }
    }

    // Clear stale image from previous command immediately
    setResult(null);
    setLoading(true);

    const controller = new AbortController();
    const delayMs = compileNonce > 0 || immediate ? 0 : 700;
    const timer = setTimeout(async () => {
      try {
        const res = await fetch('/api/compile-latex', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ packageId, code }),
          signal: controller.signal,
        });
        const data = (await res.json()) as CompileResult;
        if (!controller.signal.aborted) {
          setCachedRender(cacheKey, data);
          setResult(data);
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setResult({
            ok: false,
            error:
              err instanceof Error
                ? err.message
                : 'Không thể kết nối tới bộ biên dịch LaTeX.',
          });
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }, delayMs);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [packageId, code, cacheKey, isInternal, immediate, compileNonce]);

  if (isInternal) {
    return (
      <MathRenderer
        latex={fallbackLatex || code}
        macros={macros}
      />
    );
  }

  if (loading && !result) {
    return (
      <div className="rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0F1623] px-6 py-10 flex items-center justify-center gap-2.5 text-sm text-neutral-500 dark:text-neutral-400 min-h-[120px]">
        <Loader2 className="w-4 h-4 animate-spin text-blue-600 dark:text-blue-400" />
        <span>Đang biên dịch mã LaTeX bằng TeX Live...</span>
      </div>
    );
  }

  if (result && !result.ok) {
    return (
      <div className="rounded-lg border border-red-200 dark:border-red-900/60 bg-red-50/50 dark:bg-red-950/20 px-5 py-4 space-y-2 text-sm text-red-700 dark:text-red-300">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 font-medium">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>Lỗi biên dịch LaTeX</span>
          </div>
          <button
            type="button"
            onClick={() => setCompileNonce((n) => n + 1)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs rounded border border-red-300 dark:border-red-800 hover:bg-red-100/60 dark:hover:bg-red-900/40"
          >
            <RefreshCw className="w-3 h-3" />
            Thử lại
          </button>
        </div>
        <pre className="font-mono text-xs text-red-600 dark:text-red-400 whitespace-pre-wrap break-words overflow-x-auto">
          {result.error}
        </pre>
      </div>
    );
  }

  if (result?.ok && result.emptyOutput) {
    return (
      <div className="rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-[#0F1623] px-5 py-4 flex items-center justify-between gap-3 text-xs text-neutral-600 dark:text-neutral-300">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <span>{result.message}</span>
        </div>
        <button
          type="button"
          onClick={() => setCompileNonce((n) => n + 1)}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs rounded border border-neutral-200 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800 shrink-0"
        >
          <RefreshCw className="w-3 h-3" />
          Biên dịch lại
        </button>
      </div>
    );
  }

  const pages =
    result?.imageDataUrls && result.imageDataUrls.length > 0
      ? result.imageDataUrls
      : result?.imageDataUrl
        ? [result.imageDataUrl]
        : [];

  return (
    <div className="rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white px-6 py-6 flex flex-col items-center justify-center gap-4 min-h-[120px] relative overflow-x-auto">
      {loading && (
        <div className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-neutral-100 text-neutral-600 text-xs">
          <Loader2 className="w-3 h-3 animate-spin" />
          Đang cập nhật...
        </div>
      )}
      {pages.map((src, idx) => (
        <img
          key={idx}
          src={src}
          alt={`Kết quả biên dịch LaTeX${pages.length > 1 ? ` (trang ${idx + 1})` : ''}`}
          className="max-w-full h-auto select-none"
        />
      ))}
    </div>
  );
}
