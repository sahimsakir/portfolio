export type ArticleBlock =
  | { type: 'heading' | 'paragraph'; text: string }
  | { type: 'code'; language: string; text: string }
  | { type: 'image'; src: string; alt: string }
  | { type: 'bullets' | 'steps'; items: string[] };

/**
 * Turns one entry of a post's `content` array into a block. Supported forms:
 * "## Heading", "```lang\ncode\n```", "![alt](/image.webp)", "- item" lines,
 * "1. item" lines, and plain paragraphs. Also used by vite.config.ts.
 */
export function parseArticleBlock(source: string): ArticleBlock {
  if (source.startsWith('## ')) return { type: 'heading', text: source.slice(3) };

  const code = source.match(/^```(\w*)\n([\s\S]*?)\n```$/);
  if (code) return { type: 'code', language: code[1], text: code[2] };

  const image = source.match(/^!\[(.*)\]\((\S+)\)$/);
  if (image) return { type: 'image', alt: image[1], src: image[2] };

  const lines = source.split('\n');
  if (lines.every((line) => line.startsWith('- '))) {
    return { type: 'bullets', items: lines.map((line) => line.slice(2)) };
  }
  if (lines.every((line) => /^\d+\. /.test(line))) {
    return { type: 'steps', items: lines.map((line) => line.replace(/^\d+\. /, '')) };
  }
  return { type: 'paragraph', text: source };
}

/** Splits text into plain, `code` and **bold** parts. */
export function parseInline(text: string): { type: 'text' | 'code' | 'bold'; text: string }[] {
  return text
    .split(/(`[^`]+`|\*\*[^*]+\*\*)/)
    .filter(Boolean)
    .map((part) => {
      if (part.length > 2 && part.startsWith('`')) return { type: 'code', text: part.slice(1, -1) };
      if (part.length > 4 && part.startsWith('**')) return { type: 'bold', text: part.slice(2, -2) };
      return { type: 'text', text: part };
    });
}
