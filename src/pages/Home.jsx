import { useState } from "react";
import { useSongs } from "../context/SongContext";
import UploadArea from "../components/UploadArea";
import SongTable from "../components/SongTable";
import SongGrid from "../components/SongGrid";
import Player from "../components/Player";
import ViewToggle from "../components/ViewToggle";
import "../styles/app.css";

export default function Home() {
  const { songs, setSongs, currentIndex, setCurrentIndex } = useSongs();
  const [view, setView] = useState("table");

  const handleRename = (id, newName) => {
    setSongs((prev) =>
      prev.map((song) =>
        song.id === id ? { ...song, name: newName } : song
      )
    );
  };

  return (
    <div className="app-container">

      <UploadArea
        onUpload={(newSongs) =>
          setSongs((prev) => [...prev, ...newSongs])
        }
      />

      <ViewToggle view={view} setView={setView} />

      <div className="yt-layout">
        <div className="left-icon">
          🎵
        </div>

        <div className="right-list">
          {view === "table" ? (
            <SongTable
              songs={songs}
              currentIndex={currentIndex}
              onSelect={setCurrentIndex}
              onRename={handleRename}
            />
          ) : (
            <SongGrid
              songs={songs}
              currentIndex={currentIndex}
              onSelect={setCurrentIndex}
            />
          )}
        </div>
      </div>

      <Player
        songs={songs}
        currentIndex={currentIndex}
        setCurrentIndex={setCurrentIndex}
      />
    </div>
  );
}
