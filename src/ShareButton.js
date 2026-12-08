import { useState } from 'react';

export default function ShareButton() {
  const [message, setMessage] = useState('');

  const share = async () => {
    const url = window.location.href;

    // Phones: open the normal share menu
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Muubii', url });
        return;
      } catch (error) {
        if (error.name === 'AbortError') return; // closed the menu
      }
    }

    // No share menu: copy the link
    try {
      await navigator.clipboard.writeText(url);
      setMessage('Link copied!');
    } catch {
      setMessage("Couldn't copy the link");
    }
    setTimeout(() => setMessage(''), 2000);
  };

  return (
    <div className="share">
      <span className="share__message" role="status">{message}</span>
      <button className="share__button" onClick={share} aria-label="Share this page">
        <svg viewBox="0 0 11 13" shapeRendering="crispEdges" fill="currentColor" aria-hidden="true">
          <path d="M5 0h1v1h1v1h1v1h1v1H8V3H7V2H6v7H5V2H4v1H3v1H2V3h1V2h1V1h1zM0 5h3v1H1v6h9V6H8V5h3v8H0z" />
        </svg>
      </button>
    </div>
  );
}
