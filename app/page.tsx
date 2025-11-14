import dynamic from 'next/dynamic';
import Link from 'next/link';
import { exhibits } from '@/data/exhibits';
import Header from '@/components/UI/Header';
import Sidebar from '@/components/UI/Sidebar';

const MuseumScene = dynamic(() => import('@/components/MuseumScene'), { ssr: false });

export default function Page() {
  return (
    <main>
      <div className="canvasWrap">
        <MuseumScene />
        <div className="grid" />
      </div>

      <div className="contentOverlay">
        <Header />
        <Sidebar exhibits={exhibits} />

        <div className="floatingHint">
          <span>Drag to orbit ? Scroll to zoom ? Click portals</span>
        </div>
      </div>
    </main>
  );
}
