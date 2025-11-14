import Link from 'next/link';

export default function Header() {
  return (
    <div className="header">
      <Link className="logo" href="/">UTAH TEAPOT MUSEUM</Link>
      <div className="nav">
        <Link href="/">Home</Link>
        <a href="https://en.wikipedia.org/wiki/Utah_teapot" target="_blank" rel="noreferrer">About</a>
        <a href="https://threejs.org" target="_blank" rel="noreferrer">three.js</a>
        <a href="https://github.com/pmndrs/react-three-fiber" target="_blank" rel="noreferrer">R3F</a>
      </div>
    </div>
  );
}
