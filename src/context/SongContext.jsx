import { createContext, useContext, useState, useEffect } from "react";

const SongContext = createContext();

export function SongProvider({ children }) {
  const [songs, setSongs] = useState(() => {
    try {
      const saved = localStorage.getItem("songs");
      return saved ? JSON.parse(saved) : []; // load from localStorage or empty
    } catch (e) {
      console.error("Failed to load songs from localStorage", e);
      return [];
    }
  });

  const [currentIndex, setCurrentIndex] = useState(0);

  // Save to localStorage whenever songs change
  useEffect(() => {
    try {
      const songsToStore = songs.map(song => ({
        id: song.id,
        title: song.title,
        artist: song.artist,
        url: song.url,
      }));
      // Save even if empty
      localStorage.setItem("songs", JSON.stringify(songsToStore));
    } catch (e) {
      console.error("Failed to save songs to localStorage", e);
    }
  }, [songs]);

  return (
    <SongContext.Provider value={{ songs, setSongs, currentIndex, setCurrentIndex }}>
      {children}
    </SongContext.Provider>
  );
}

export function useSongs() {
  return useContext(SongContext);
}
