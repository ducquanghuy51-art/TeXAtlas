import katex from 'katex';
import { stripLatexComments } from './latexHighlighter';

export interface KatexRenderResult {
  html: string;
  error: string | null;
}

/**
 * Pure helper that compiles a LaTeX math expression into HTML using KaTeX
 * with the provided library-specific macro table.
 */
export function renderLatexToHtml(
  source: string,
  macros: Record<string, string> = {}
): KatexRenderResult {
  const cleaned = stripLatexComments(source);
  if (!cleaned) {
    return {
      html: '',
      error: 'Chưa có biểu thức LaTeX để hiển thị.',
    };
  }

  try {
    const html = katex.renderToString(cleaned, {
      displayMode: true,
      throwOnError: true,
      strict: false,
      trust: false,
      macros: { ...macros },
    });
    return { html, error: null };
  } catch (err) {
    const rawMessage =
      err instanceof Error ? err.message : 'Cú pháp LaTeX không hợp lệ.';
    return {
      html: '',
      error: rawMessage.replace(/^KaTeX parse error:\s*/i, ''),
    };
  }
}
