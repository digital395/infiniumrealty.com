import Link from 'next/link';
import { Fragment, type ReactNode } from 'react';

// Matches **bold** and [label](url)
const TOKEN = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;

function renderLink(label: string, href: string, key: string): ReactNode {
  const cls = 'text-brand-blue underline underline-offset-4 hover:text-brand-gold break-words';

  if (href.startsWith('/')) {
    return (
      <Link key={key} href={href} className={cls}>
        {label}
      </Link>
    );
  }
  const external = /^https?:\/\//.test(href);
  return (
    <a
      key={key}
      href={href}
      className={cls}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {label}
    </a>
  );
}

function renderLine(line: string, lineKey: string): ReactNode[] {
  return line.split(TOKEN).map((part, i) => {
    const key = `${lineKey}-${i}`;
    if (!part) return null;

    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={key} className="text-brand-navy font-semibold">
          {part.slice(2, -2)}
        </strong>
      );
    }

    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) return renderLink(link[1], link[2], key);

    return <Fragment key={key}>{part}</Fragment>;
  });
}

export function RichText({ text }: { text: string }) {
  const lines = text.split('\n');
  return (
    <>
      {lines.map((line, i) => (
        <Fragment key={i}>
          {i > 0 && <br />}
          {renderLine(line, String(i))}
        </Fragment>
      ))}
    </>
  );
}
