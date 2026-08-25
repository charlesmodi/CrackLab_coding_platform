import { formatSQL } from './sqlRunner';

/**
 * Universal code formatter supporting multiple languages
 */
export function formatCode(code: string, language: string): string {
  if (!code || !code.trim()) return code;

  const lang = language.toLowerCase();

  // SQL Formatting
  if (lang.includes('sql')) {
    const dialect = lang.includes('mysql') ? 'mysql' : 'postgresql';
    return formatSQL(code, dialect);
  }

  // Python Formatting
  if (lang === 'python' || lang === 'py') {
    return formatPythonCode(code);
  }

  // JS / TS / Java / C++ C-style formatting
  return formatCStyleCode(code);
}

/**
 * C-Style (JS/TS/Java/C++) code formatter
 */
function formatCStyleCode(code: string): string {
  const lines = code.split('\n');
  let indentLevel = 0;
  const indentStr = '  '; // 2 spaces
  const formattedLines: string[] = [];

  for (let rawLine of lines) {
    const trimmed = rawLine.trim();

    if (!trimmed) {
      formattedLines.push('');
      continue;
    }

    // Closing brackets reduce indent level before rendering
    if (trimmed.startsWith('}') || trimmed.startsWith(']') || trimmed.startsWith(')')) {
      indentLevel = Math.max(0, indentLevel - 1);
    }

    // Format current line with indentation
    const formatted = indentStr.repeat(indentLevel) + trimmed;
    formattedLines.push(formatted);

    // Count open vs close braces in line (excluding strings/comments roughly)
    const openBraces = (trimmed.match(/\{/g) || []).length;
    const closeBraces = (trimmed.match(/\}/g) || []).length;
    
    // If line ended with an open brace, increase indent
    if (trimmed.endsWith('{')) {
      if (openBraces > closeBraces) {
        indentLevel += (openBraces - closeBraces);
      } else if (!trimmed.startsWith('}')) {
        indentLevel += 1;
      }
    } else {
      const netIndent = openBraces - closeBraces;
      if (netIndent > 0 && !trimmed.startsWith('}')) {
        indentLevel += netIndent;
      }
    }
  }

  return formattedLines.join('\n');
}

/**
 * Python indentation formatter
 */
function formatPythonCode(code: string): string {
  const lines = code.split('\n');
  let indentLevel = 0;
  const indentStr = '    '; // 4 spaces for python PEP-8
  const formattedLines: string[] = [];

  for (let rawLine of lines) {
    const trimmed = rawLine.trim();

    if (!trimmed) {
      formattedLines.push('');
      continue;
    }

    // Dedent keywords in python
    if (trimmed.startsWith('return ') || trimmed.startsWith('pass') || trimmed.startsWith('break') || trimmed.startsWith('continue')) {
      // Keep level for this line, but might decrease after
    }

    if (trimmed.startsWith('elif ') || trimmed.startsWith('else:') || trimmed.startsWith('except') || trimmed.startsWith('finally:')) {
      indentLevel = Math.max(0, indentLevel - 1);
    }

    const formatted = indentStr.repeat(indentLevel) + trimmed;
    formattedLines.push(formatted);

    // If line ends with colon, indent next line
    if (trimmed.endsWith(':')) {
      indentLevel += 1;
    }
  }

  return formattedLines.join('\n');
}
