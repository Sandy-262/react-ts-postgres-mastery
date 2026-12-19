import React, { useMemo, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import type { CodeLang } from '../types';

interface CodeBlockProps {
  code: string;
  lang: CodeLang;
  filename?: string;
  title?: string;
  caption?: string;
}

const KEYWORDS: Record<string, Set<string>> = {
  java: new Set([
    'public', 'private', 'protected', 'class', 'interface', 'record', 'sealed', 'permits',
    'extends', 'implements', 'final', 'static', 'void', 'return', 'new', 'if', 'else',
    'switch', 'case', 'default', 'for', 'while', 'try', 'catch', 'finally', 'throw',
    'throws', 'import', 'package', 'var', 'null', 'true', 'false', 'this', 'super',
    'boolean', 'int', 'long', 'double', 'float', 'byte', 'char', 'async', 'yield',
  ]),
  typescript: new Set([
    'const', 'let', 'var', 'function', 'return', 'interface', 'type', 'extends', 'implements',
    'class', 'export', 'import', 'from', 'default', 'as', 'if', 'else', 'switch', 'case',
    'for', 'of', 'in', 'while', 'try', 'catch', 'finally', 'throw', 'new', 'async', 'await',
    'readonly', 'keyof', 'typeof', 'instanceof', 'never', 'unknown', 'any', 'void', 'null',
    'undefined', 'true', 'false', 'satisfies', 'enum', 'is', 'infer', 'private', 'public',
  ]),
  sql: new Set([
    'SELECT', 'FROM', 'WHERE', 'JOIN', 'INNER', 'LEFT', 'RIGHT', 'FULL', 'OUTER', 'CROSS',
    'ON', 'GROUP', 'BY', 'HAVING', 'ORDER', 'ASC', 'DESC', 'LIMIT', 'OFFSET', 'INSERT',
    'INTO', 'VALUES', 'UPDATE', 'SET', 'DELETE', 'CREATE', 'TABLE', 'INDEX', 'VIEW', 'ALTER',
    'DROP', 'CONSTRAINT', 'PRIMARY', 'KEY', 'FOREIGN', 'REFERENCES', 'UNIQUE', 'CHECK',
    'NOT', 'NULL', 'DEFAULT', 'GENERATED', 'ALWAYS', 'AS', 'IDENTITY', 'CASCADE', 'RESTRICT',
    'WITH', 'RECURSIVE', 'UNION', 'ALL', 'INTERSECT', 'EXCEPT', 'CASE', 'WHEN', 'THEN',
    'ELSE', 'END', 'AND', 'OR', 'ILIKE', 'LIKE', 'IN', 'EXISTS', 'BETWEEN', 'IS', 'TRUE',
    'FALSE', 'DISTINCT', 'RETURNING', 'CONFLICT', 'DO', 'NOTHING', 'BEGIN', 'COMMIT',
    'ROLLBACK', 'TRANSACTION', 'FOR', 'OVER', 'PARTITION', 'ROWS', 'FILTER', 'EXPLAIN',
    'ANALYZE', 'BUFFERS', 'MERGE', 'USING', 'MATCHED', 'JSON_TABLE', 'PATH', 'COLUMNS',
    'USING', 'INCLUDE', 'GIN', 'BTREE', 'OLD', 'NEW', 'SERIAL', 'TEXT', 'INTEGER', 'INT',
    'BIGINT', 'NUMERIC', 'BOOLEAN', 'TIMESTAMPTZ', 'JSONB', 'UUID', 'VARCHAR', 'TYPE', 'ENUM',
    'CURRENT_TIMESTAMP', 'NOW', 'COALESCE', 'NULLIF', 'CAST',
  ]),
  bash: new Set(['cd', 'npm', 'npx', 'docker', 'compose', 'up', 'down', 'git', 'clone', 'psql', 'export', 'curl', 'echo', 'run', 'install']),
};

function tokenize(code: string, lang: CodeLang): React.ReactNode[] {
  const effectiveLang = lang === 'tsx' ? 'typescript' : lang;
  const kwSet = KEYWORDS[effectiveLang] ?? new Set<string>();
  const isSql = effectiveLang === 'sql';

  const regex =
    effectiveLang === 'sql'
      ? /(--[^\n]*|\/\*[\s\S]*?\*\/|'(?:''|[^'])*'|\b\d+(?:\.\d+)?\b|\$\d+|\b[A-Za-z_][A-Za-z0-9_]*\b)/g
      : effectiveLang === 'bash'
        ? /(#[^\n]*|"(?:\\.|[^"])*"|'(?:\\.|[^'])*'|\b[A-Za-z_][A-Za-z0-9_-]*\b)/g
        : effectiveLang === 'json'
          ? /("(?:\\.|[^"])*"\s*:|"(?:\\.|[^"])*"|\b(?:true|false|null)\b|-?\b\d+(?:\.\d+)?\b)/g
          : /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|`(?:\\.|[^`])*`|"(?:\\.|[^"])*"|'(?:\\.|[^'])*'|@[A-Za-z_][A-Za-z0-9_]*|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;

  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = regex.exec(code)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(code.slice(lastIndex, match.index));
    }
    const token = match[0];
    let cls = '';

    if (
      token.startsWith('//') ||
      token.startsWith('/*') ||
      (isSql && token.startsWith('--')) ||
      (effectiveLang === 'bash' && token.startsWith('#'))
    ) {
      cls = 'tok-com';
    } else if (token.startsWith('@')) {
      cls = 'tok-ann';
    } else if (effectiveLang === 'json' && token.endsWith(':')) {
      cls = 'tok-type';
    } else if (token.startsWith("'") || token.startsWith('"') || token.startsWith('`')) {
      cls = 'tok-str';
    } else if (/^-?\d/.test(token) || (isSql && token.startsWith('$'))) {
      cls = 'tok-num';
    } else if (isSql && kwSet.has(token.toUpperCase())) {
      cls = 'tok-kw';
    } else if (!isSql && kwSet.has(token)) {
      cls = 'tok-kw';
    } else if (/^[A-Z][A-Za-z0-9_]*$/.test(token) && !isSql) {
      cls = 'tok-type';
    } else if (code[match.index + token.length] === '(') {
      cls = 'tok-fn';
    }

    if (cls) {
      nodes.push(
        <span key={key++} className={cls}>
          {token}
        </span>,
      );
    } else {
      nodes.push(token);
    }
    lastIndex = match.index + token.length;
  }

  if (lastIndex < code.length) {
    nodes.push(code.slice(lastIndex));
  }
  return nodes;
}

const LANG_LABEL: Record<CodeLang, string> = {
  java: 'Java',
  typescript: 'TS',
  tsx: 'TSX',
  sql: 'SQL',
  bash: 'Bash',
  json: 'JSON',
};

export const CodeBlock: React.FC<CodeBlockProps> = ({ code, lang, filename, title, caption }) => {
  const [copied, setCopied] = useState(false);
  const highlighted = useMemo(() => tokenize(code.trimEnd(), lang), [code, lang]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code.trimEnd());
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // clipboard blocked
    }
  };

  return (
    <figure style={{ margin: 0 }}>
      <div className="code-wrapper">
        <div className="code-header">
          <div className="code-header-left">
            <span className={`code-lang-pill lang-${lang}`}>{LANG_LABEL[lang]}</span>
            <span>{filename || title || ''}</span>
          </div>
          <button type="button" className="code-copy-btn" onClick={handleCopy} aria-label="Copy code">
            {copied ? <Check size={13} /> : <Copy size={13} />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>
        <pre className="code-pre">
          <code>{highlighted}</code>
        </pre>
      </div>
      {caption && (
        <figcaption style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '-0.35rem', marginBottom: '0.9rem' }}>
          {caption}
        </figcaption>
      )}
    </figure>
  );
};
