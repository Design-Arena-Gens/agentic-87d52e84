"use client";

import Link from 'next/link';
import type { Exhibit } from '@/data/exhibits';

export default function Sidebar({ exhibits }: { exhibits: Exhibit[] }) {
  return (
    <aside className="sidebar">
      <h3>Exhibitions</h3>
      <p>Click a portal in 3D or jump directly:</p>
      <div style={{ display: 'grid', gap: 8 }}>
        {exhibits.map((e) => (
          <Link key={e.slug} className="exhibitLink" href={`/exhibits/${e.slug}`}>
            <div style={{ fontWeight: 700 }}>{e.title}</div>
            <div style={{ color: 'var(--muted)', fontSize: 12 }}>{e.highlight}</div>
          </Link>
        ))}
      </div>
    </aside>
  );
}
