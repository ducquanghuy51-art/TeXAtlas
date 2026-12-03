import { useMemo } from 'react';
import { AlertCircle } from 'lucide-react';
import { renderLatexToHtml } from '../../utils/katexRenderer';

interface MathRendererProps {
  latex: string;
  macros?: Record<string, string>;
}

export function MathRenderer({ latex, macros = {} }: MathRendererProps) {
  const rendered = useMemo(
    () => renderLatexToHtml(latex, macros),
    [latex, macros]
  );

  if (rendered.error) {
    return (
      <div className="rounded-lg border border-red-200 dark:border-red-900/60 bg-red-50/50 dark:bg-red-950/20 px-5 py-4 flex items-start gap-3 text-sm text-red-700 dark:text-red-300">
        <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
        <div className="space-y-1">
          <p className="font-medium">Không thể render công thức</p>
          <p className="font-mono text-xs text-red-600 dark:text-red-400 break-words">
            {rendered.error}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0F1623] px-6 py-8 flex items-center justify-center min-h-[120px] overflow-x-auto">
      <div
        className="text-neutral-900 dark:text-neutral-100 max-w-full"
        dangerouslySetInnerHTML={{ __html: rendered.html }}
      />
    </div>
  );
}
