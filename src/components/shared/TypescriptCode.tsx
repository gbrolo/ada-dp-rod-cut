import { useState } from 'react';

type TokenType = 'keyword' | 'string' | 'number' | 'comment' | 'function' | 'type' | 'plain';

const TS_KEYWORDS = new Set([
  'const', 'let', 'var', 'function', 'return', 'for', 'if', 'else', 'while',
  'new', 'Math', 'Array', 'typeof', 'instanceof', 'true', 'false', 'null',
  'undefined', 'void', 'break', 'continue', 'of', 'in', 'export', 'import',
  'class', 'extends', 'interface', 'type', 'as', 'from',
]);

const TS_TYPES = new Set(['number', 'string', 'boolean', 'any', 'void', 'never', 'null', 'undefined']);

function tokenizeLine(line: string): Array<{ text: string; type: TokenType }> {
  const tokens: Array<{ text: string; type: TokenType }> = [];

  // Handle single-line comments
  const commentIdx = line.indexOf('//');
  if (commentIdx !== -1) {
    const before = line.slice(0, commentIdx);
    const comment = line.slice(commentIdx);
    if (before) tokens.push(...tokenizeLine(before));
    tokens.push({ text: comment, type: 'comment' });
    return tokens;
  }

  // Simple tokenizer using regex
  const regex = /("(?:[^"\\]|\\.)*")|('(?:[^'\\]|\\.)*')|([-]?\d+\.?\d*(?:Infinity)?)|([A-Za-z_$][A-Za-z0-9_$]*)|(\s+)|([-+*/=<>!&|?:;,.()\[\]{}])|(.)/g;
  let match;

  while ((match = regex.exec(line)) !== null) {
    const [full, strDouble, strSingle, num, word, space] = match;

    if (strDouble || strSingle) {
      tokens.push({ text: full, type: 'string' });
    } else if (num) {
      tokens.push({ text: full, type: 'number' });
    } else if (word) {
      if (TS_KEYWORDS.has(word)) {
        tokens.push({ text: full, type: 'keyword' });
      } else if (TS_TYPES.has(word)) {
        tokens.push({ text: full, type: 'type' });
      } else if (/^[A-Z]/.test(word)) {
        tokens.push({ text: full, type: 'type' });
      } else if (regex.source && full.endsWith('(')) {
        tokens.push({ text: full, type: 'function' });
      } else {
        tokens.push({ text: full, type: 'plain' });
      }
    } else if (space) {
      tokens.push({ text: full, type: 'plain' });
    } else {
      tokens.push({ text: full, type: 'plain' });
    }
  }

  return tokens;
}

const typeColorMap: Record<TokenType, string> = {
  keyword: 'code-keyword',
  string: 'code-string',
  number: 'code-number',
  comment: 'code-comment',
  function: 'code-function',
  type: 'code-type',
  plain: 'code-plain',
};

type Props = {
  code: string;
  title?: string;
};

export default function TypescriptCode({ code, title }: Props) {
  const [copied, setCopied] = useState(false);
  const lines = code.split('\n');

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-xl border border-slate-700 overflow-hidden">
      <div className="bg-slate-800 px-4 py-2 border-b border-slate-700 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30">TS</span>
          {title && <span className="font-mono text-sm text-slate-300">{title}</span>}
        </div>
        <button
          onClick={handleCopy}
          className="text-xs text-slate-400 hover:text-slate-200 transition-colors px-2 py-1 rounded hover:bg-slate-700"
        >
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      <div className="bg-slate-950 p-4 overflow-x-auto">
        <pre className="text-sm leading-relaxed font-mono">
          {lines.map((line, idx) => (
            <div key={idx} className="flex">
              <span className="select-none text-slate-700 w-8 text-right mr-4 flex-shrink-0">{idx + 1}</span>
              <span>
                {tokenizeLine(line).map((token, ti) => (
                  <span key={ti} className={typeColorMap[token.type]}>{token.text}</span>
                ))}
              </span>
            </div>
          ))}
        </pre>
      </div>
    </div>
  );
}
