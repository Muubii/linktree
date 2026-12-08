import { useEffect, useState } from 'react';

export default function ShareButton() {
  const [message, setMessage] = useState('');

  // Hide the notification after 2 seconds
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(''), 2000);
    return () => clearTimeout(timer);
  }, [message]);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setMessage('Link copied!');
    } catch {
      setMessage("Couldn't copy the link");
    }
  };

  return (
    <div className="share">
      <span className="share__message" role="status">{message}</span>
      <button className="button share__button" onClick={copyLink} aria-label="Copy link to this page">
        <svg viewBox="0 0 11 13" shapeRendering="crispEdges" fill="currentColor" aria-hidden="true">
          <path d="M5 0h1v1h1v1h1v1h1v1H8V3H7V2H6v7H5V2H4v1H3v1H2V3h1V2h1V1h1zM0 5h3v1H1v6h9V6H8V5h3v8H0z" />
        </svg>
      </button>
    </div>
  );
}
