import "../styles/songgrid.css"

export default function SongGrid({ songs, currentIndex, onSelect }) {
  return (
    <div className="yt-grid-column">
      {songs.map((song, index) => (
        <div
          key={song.id}
          className={`yt-card ${currentIndex === index ? "active-song" : ""}`}
          onClick={() => onSelect(index)}
        >
          <p className="yt-title">🎵 {song.name}</p>
          <p className="yt-year">{new Date().getFullYear()}</p>
        </div>
      ))}
    </div>
  );
}
