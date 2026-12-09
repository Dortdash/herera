'use client';

import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';

type Item = { href: string; label: string; sub?: boolean; count?: number };

export default function SideNav({ items }: { items: Item[] }) {
  const pathname = usePathname();
  const type = useSearchParams().get('type');
  const isCurrent = (href: string) => {
    const [p, q] = href.split('?');
    if (q) return pathname === p && `type=${type}` === q;
    if (p === '/admin') return pathname === '/admin';
    return pathname === p && !type;
  };
  return (
    <nav aria-label="Admin">
      {items.map((it) => (
        <Link key={it.href} href={it.href} className={it.sub ? 'adm-sub' : undefined} aria-current={isCurrent(it.href) ? 'page' : undefined}>
          {it.label}
          {typeof it.count === 'number' && it.count > 0 && <span className="adm-pill new">{it.count}</span>}
        </Link>
      ))}
    </nav>
  );
}
