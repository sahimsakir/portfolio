import { parseArticleBlock, parseInline } from '@/utils/articleBlocks';

function Inline({ text }: { text: string }) {
  return parseInline(text).map((part, i) => {
    if (part.type === 'code') {
      return (
        <code key={i} className="rounded bg-white/[0.07] px-1.5 py-0.5 font-mono text-[0.88em] text-ink">
          {part.text}
        </code>
      );
    }
    if (part.type === 'bold') {
      return (
        <strong key={i} className="font-semibold text-ink">
          {part.text}
        </strong>
      );
    }
    return part.text;
  });
}

function Block({ source }: { source: string }) {
  const block = parseArticleBlock(source);
  const listClass = 'space-y-3 pl-6 text-base leading-[1.75] text-ink-dim marker:text-accent-indigo';

  switch (block.type) {
    case 'heading':
      return <h2 className="pt-5 font-display text-2xl font-semibold text-ink">{block.text}</h2>;
    case 'code':
      return (
        <pre
          tabIndex={0}
          aria-label={block.language ? `${block.language} code example` : 'Code example'}
          className="overflow-x-auto rounded-xl border border-white/10 bg-[#111116] p-4 font-mono text-[13px] leading-6 text-[#dcdce6] sm:p-5"
        >
          <code>{block.text}</code>
        </pre>
      );
    case 'image':
      return (
        <img
          src={block.src}
          alt={block.alt}
          width={1200}
          height={640}
          loading="lazy"
          decoding="async"
          className="h-auto w-full rounded-xl border border-white/10"
        />
      );
    case 'bullets':
    case 'steps': {
      const List = block.type === 'steps' ? 'ol' : 'ul';
      return (
        <List className={`${block.type === 'steps' ? 'list-decimal' : 'list-disc'} ${listClass}`}>
          {block.items.map((item) => (
            <li key={item} className="pl-1">
              <Inline text={item} />
            </li>
          ))}
        </List>
      );
    }
    default:
      return (
        <p className="text-base leading-[1.85] text-ink-dim">
          <Inline text={block.text} />
        </p>
      );
  }
}

export function ArticleContent({ content }: { content: string[] }) {
  return content.map((source, i) => <Block key={i} source={source} />);
}
