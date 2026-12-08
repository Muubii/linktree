import PixelHeart from './PixelHeart';
import ShareButton from './ShareButton';
import { links } from './links';

export default function App() {
  return (
    <>
      <ShareButton />
      <main className="card">
        <PixelHeart />
        <h1>Hi, I'm Sam :&gt;</h1>
        <p>nice too meet u!</p>
        <nav aria-label="Social links">
          {links.map(({ name, url, icon: Icon }) => (
            <a key={name} className="link" href={url} target="_blank" rel="noreferrer">
              <span className="link__arrow" aria-hidden="true">&gt;</span>
              <span className="link__name">{name}</span>
              <Icon aria-hidden="true" />
            </a>
          ))}
        </nav>
      </main>
    </>
  );
}
