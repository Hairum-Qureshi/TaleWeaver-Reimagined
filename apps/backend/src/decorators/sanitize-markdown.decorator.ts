import { marked } from 'marked';
import DOMPurify from 'isomorphic-dompurify';
import { Transform } from 'class-transformer';

const ALLOWED_TAGS = [
  'p',
  'br',
  'h1',
  'strong',
  'em',
  'u',
  'ul',
  'ol',
  'li',
  'blockquote',
];

function sanitizeMarkdown(markdown: string): string {
  const html = marked.parse(markdown, {
    async: false,
  });

  return DOMPurify.sanitize(html, {
    ALLOWED_TAGS,
    ALLOWED_ATTR: [],
    ALLOW_DATA_ATTR: false,
  });
}

export function SanitizeMarkdown() {
  return Transform(({ value }) => {
    if (typeof value !== 'string') {
      return value;
    }

    return sanitizeMarkdown(value);
  });
}
