import dynamic from 'next/dynamic';
import { notFound } from 'next/navigation';
import { exhibits } from '@/data/exhibits';
import Header from '@/components/UI/Header';

const ExhibitScene = dynamic(() => import('./scene'), { ssr: false });

export async function generateStaticParams() {
  return exhibits.map((e) => ({ slug: e.slug }));
}

export default function ExhibitPage({ params }: { params: { slug: string }}) {
  const exhibit = exhibits.find((e) => e.slug === params.slug);
  if (!exhibit) return notFound();
  return (
    <main>
      <div className="canvasWrap">
        <ExhibitScene slug={exhibit.slug} title={exhibit.title} />
        <div className="grid" />
      </div>
      <div className="contentOverlay">
        <Header />
        <div className="sidebar">
          <h3>{exhibit.title}</h3>
          <p>{exhibit.blurb}</p>
        </div>
        <div className="floatingHint">
          <span>Drag to orbit ? Scroll to zoom</span>
        </div>
      </div>
    </main>
  );
}
