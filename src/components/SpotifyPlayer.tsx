const SPOTIFY_PATTERN =
  /open\.spotify\.com\/(?:intl-[a-z]+\/)?(track|album|playlist|episode)\/([A-Za-z0-9]+)/;

export default function SpotifyPlayer({
  url,
  title = "Song for today",
}: {
  url: string;
  title?: string;
}) {
  const match = url.match(SPOTIFY_PATTERN);

  if (!match) {
    return <p className="song-pending">The song for this day is still being picked.</p>;
  }

  const [, kind, id] = match;
  const embedSrc = `https://open.spotify.com/embed/${kind}/${id}?utm_source=generator`;
  const openHref = `https://open.spotify.com/${kind}/${id}`;
  const height = kind === "track" || kind === "episode" ? 152 : 352;

  return (
    <div className="song">
      <iframe
        title={title}
        src={embedSrc}
        width="100%"
        height={height}
        frameBorder="0"
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        loading="lazy"
      />
      <a className="btn btn-quiet" href={openHref} target="_blank" rel="noopener noreferrer">
        Open in Spotify
      </a>
    </div>
  );
}
