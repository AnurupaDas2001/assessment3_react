import { useSongs } from "../context/SongContext";

export default function Playlist() {
  const { songs } = useSongs();

  return (
    <div style={{ padding: "20px", color: "white" }}>
      <h1>🎵 Playlist</h1>

      {songs.length === 0 ? (
        <p>No songs available.</p>
      ) : (
        <ul>
          {songs.map((song) => (
            <li key={song.id} style={{ marginBottom: "8px" }}>
              🎶 {song.name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
