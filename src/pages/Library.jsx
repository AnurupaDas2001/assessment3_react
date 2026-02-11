import { useSongs } from "../context/SongContext";

export default function Library() {
  const { songs, currentIndex, setCurrentIndex } = useSongs();

  return (
    <div style={{ padding: "20px", color: "white" }}>
      <h1>📚 Library</h1>

      {songs.length === 0 ? (
        <p>No songs uploaded yet.</p>
      ) : (
        songs.map((song, index) => (
          <div
            key={song.id}
            onClick={() => setCurrentIndex(index)}
            style={{
              padding: "10px",
              marginBottom: "10px",
              cursor: "pointer",
              background:
                index === currentIndex
                  ? "linear-gradient(45deg,#1db954,#ff4ecd)"
                  : "rgba(255,255,255,0.1)"
            }}
          >
            🎵 {song.name}
          </div>
        ))
      )}
    </div>
  );
}
