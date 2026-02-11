import { useState } from "react";

export default function SongTable({
  songs,
  currentIndex,
  onSelect,
  onRename,
}) {
  const [editingId, setEditingId] = useState(null);

  return (
    <table className="song-table">
      <thead>
        <tr>
          <th>Song Number</th>
          <th>Song Name</th>
          <th>Edit</th>
        </tr>
      </thead>

      <tbody>
        {songs.map((song, index) => (
          <tr
            key={song.id}
            className={currentIndex === index ? "active-row" : ""}
            onClick={() => onSelect(index)}
          >
            <td>{index + 1}</td>

            <td>
              {editingId === song.id ? (
                <input
                  className="rename-input"
                  value={song.name}
                  onChange={(e) =>
                    onRename(song.id, e.target.value)
                  }
                  onBlur={() => setEditingId(null)}
                  autoFocus
                />
              ) : (
                song.name
              )}
            </td>

            <td>
              <button
                className="edit-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  setEditingId(song.id);
                }}
              >
                ✏️
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
