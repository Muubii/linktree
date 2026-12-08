import PixelHeart from './PixelHeart';
import ShareButton from './ShareButton';
import { links } from './links';

export default function App() {
  return (
    <>
      <ShareButton />
      <main className="popup">
        <PixelHeart />
        <div className="popup__panel">
          <h1>Hi, I'm Sam :&gt;</h1>
          <p>nice too meet u!</p>
          <nav aria-label="Social links">
            {links.map(({ name, url, icon: Icon }) => (
              <a key={name} className="button link" href={url} target="_blank" rel="noreferrer">
                <Icon className="link__icon" aria-hidden="true" />
                <span className="link__name">{name}</span>
                <span className="link__arrow" aria-hidden="true">&gt;</span>
              </a>
            ))}
          </nav>
        </div>
      </main>
    </>
  );
}
