import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import {
  tokenizeLatexLine,
  type LatexTokenType,
} from '../../utils/latexHighlighter';

interface LatexCodeBlockProps {
  code: string;
  label?: string;
  showLineNumbers?: boolean;
}

const TOKEN_CLASSES: Record<LatexTokenType, string> = {
  command: 'text-blue-700 dark:text-sky-400 font-medium',
  environment: 'text-emerald-700 dark:text-emerald-400 font-medium',
  brace: 'text-amber-700 dark:text-amber-300',
  bracket: 'text-violet-700 dark:text-violet-300',
  math: 'text-cyan-700 dark:text-cyan-300 font-medium',
  param: 'text-rose-600 dark:text-rose-400 font-medium',
  comment: 'text-neutral-400 dark:text-neutral-500 italic',
  operator: 'text-teal-700 dark:text-teal-300',
  number: 'text-orange-600 dark:text-orange-300',
  text: 'text-neutral-800 dark:text-neutral-200',
};

export function LatexCodeBlock({
  code,
  label = 'LaTeX',
  showLineNumbers = true,
}: LatexCodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const lines = code.split('\n');

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = code;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  }

  return (
    <div className="rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0F1623] overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2 border-b border-neutral-200/80 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-900/60">
        <span className="text-xs font-mono text-neutral-500 dark:text-neutral-400">
          {label}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-200/60 dark:hover:bg-neutral-800 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 whitespace-nowrap shrink-0"
          aria-label="Sao chép đoạn mã LaTeX"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span className="text-emerald-700 dark:text-emerald-400">
                Đã chép
              </span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Sao chép</span>
            </>
          )}
        </button>
      </div>

      <div className="overflow-x-auto py-3.5 px-4">
        <pre className="font-mono text-[13px] leading-6 m-0">
          <code>
            {lines.map((line, lineIdx) => {
              const tokens = tokenizeLatexLine(line);
              return (
                <div key={lineIdx} className="flex">
                  {showLineNumbers && (
                    <span
                      className="select-none w-7 shrink-0 text-right pr-4 text-neutral-400 dark:text-neutral-600 tabular-nums text-xs leading-6"
                      aria-hidden="true"
                    >
                      {lineIdx + 1}
                    </span>
                  )}
                  <span className="flex-1 whitespace-pre">
                    {tokens.length === 0
                      ? ' '
                      : tokens.map((token, tokenIdx) => (
                          <span
                            key={tokenIdx}
                            className={TOKEN_CLASSES[token.type]}
                          >
                            {token.value}
                          </span>
                        ))}
                  </span>
                </div>
              );
            })}
          </code>
        </pre>
      </div>
    </div>
  );
}
