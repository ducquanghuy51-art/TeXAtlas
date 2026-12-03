export type LatexTokenType =
  | 'comment'
  | 'command'
  | 'environment'
  | 'brace'
  | 'bracket'
  | 'math'
  | 'param'
  | 'operator'
  | 'number'
  | 'text';

export interface LatexToken {
  type: LatexTokenType;
  value: string;
}

/**
 * Tokenizes a LaTeX source line into semantic syntax tokens for clean highlighting.
 */
export function tokenizeLatexLine(line: string): LatexToken[] {
  const tokens: LatexToken[] = [];
  let i = 0;

  while (i < line.length) {
    const ch = line[i];

    // Line comment starting with unescaped %
    if (ch === '%') {
      tokens.push({ type: 'comment', value: line.slice(i) });
      break;
    }

    // Macro parameter #1, #2, etc.
    if (ch === '#' && i + 1 < line.length && /[0-9#]/.test(line[i + 1])) {
      tokens.push({ type: 'param', value: line.slice(i, i + 2) });
      i += 2;
      continue;
    }

    // Math shift $ or $$
    if (ch === '$') {
      if (line[i + 1] === '$') {
        tokens.push({ type: 'math', value: '$$' });
        i += 2;
      } else {
        tokens.push({ type: 'math', value: '$' });
        i += 1;
      }
      continue;
    }

    // Backslash commands or escaped characters
    if (ch === '\\') {
      const rest = line.slice(i);
      const envMatch = rest.match(/^\\(begin|end)\{([^}]*)\}/);
      if (envMatch) {
        tokens.push({ type: 'command', value: `\\${envMatch[1]}` });
        tokens.push({ type: 'brace', value: '{' });
        tokens.push({ type: 'environment', value: envMatch[2] });
        tokens.push({ type: 'brace', value: '}' });
        i += envMatch[0].length;
        continue;
      }

      const cmdMatch = rest.match(/^\\[a-zA-Z@*]+/);
      if (cmdMatch) {
        tokens.push({ type: 'command', value: cmdMatch[0] });
        i += cmdMatch[0].length;
        continue;
      }

      // Single escaped symbol like \\, \{, \}, \, , \; , \|
      if (i + 1 < line.length) {
        tokens.push({ type: 'command', value: line.slice(i, i + 2) });
        i += 2;
        continue;
      }
    }

    // Curly braces
    if (ch === '{' || ch === '}') {
      tokens.push({ type: 'brace', value: ch });
      i += 1;
      continue;
    }

    // Square brackets
    if (ch === '[' || ch === ']') {
      tokens.push({ type: 'bracket', value: ch });
      i += 1;
      continue;
    }

    // Alignment / script operators
    if (ch === '&' || ch === '^' || ch === '_' || ch === '=' || ch === '+' || ch === '-') {
      tokens.push({ type: 'operator', value: ch });
      i += 1;
      continue;
    }

    // Numbers
    if (/[0-9]/.test(ch)) {
      const numMatch = line.slice(i).match(/^[0-9]+(\.[0-9]+)?/);
      if (numMatch) {
        tokens.push({ type: 'number', value: numMatch[0] });
        i += numMatch[0].length;
        continue;
      }
    }

    // Plain text / whitespace run
    let end = i + 1;
    while (
      end < line.length &&
      !'%#$\\{}[]&^_=+-0123456789'.includes(line[end])
    ) {
      end += 1;
    }
    tokens.push({ type: 'text', value: line.slice(i, end) });
    i = end;
  }

  return tokens;
}

/**
 * Strips LaTeX line comments while preserving escaped percent signs (\%).
 */
export function stripLatexComments(source: string): string {
  return source
    .split('\n')
    .map((line) => {
      let escaped = false;
      for (let i = 0; i < line.length; i++) {
        if (line[i] === '\\') {
          escaped = !escaped;
          continue;
        }
        if (line[i] === '%' && !escaped) {
          return line.slice(0, i);
        }
        escaped = false;
      }
      return line;
    })
    .join('\n')
    .trim();
}
