import { useRef, useState, useEffect } from "react";

export default function Player({ songs, currentIndex, setCurrentIndex }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  const currentSong = songs[currentIndex];

 
  useEffect(() => {
    if (!audioRef.current || !currentSong) return;

    const audio = audioRef.current;
    audio.pause();
    audio.currentTime = 0;
    audio.src = currentSong.url;

    setTimeout(() => {
      try {
        audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false); 
      }
    }, 100);
  }, [currentIndex, currentSong]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) audioRef.current.pause();
    else audioRef.current.play();
    setIsPlaying(!isPlaying);
  };

  const handleEnded = () => {
    if (currentIndex < songs.length - 1) setCurrentIndex(currentIndex + 1);
  };

  const handleTimeUpdate = () => {
    const audio = audioRef.current;
    if (!audio || !isFinite(audio.duration)) return;
    setProgress((audio.currentTime / audio.duration) * 100);
  };

  const handleSeek = (e) => {
    const audio = audioRef.current;
    if (!audio || !isFinite(audio.duration)) return;
    audio.currentTime = (e.target.value / 100) * audio.duration;
    setProgress(e.target.value);
  };

  if (!currentSong) return null;

  return (
    <div className="player">
      <div>🎵 <strong>{currentSong.name}</strong></div>

      <div className="player-controls">
        <button
          onClick={() =>
            setCurrentIndex(currentIndex > 0 ? currentIndex - 1 : songs.length - 1)
          }
        >
          ⏮
        </button>
        <button onClick={togglePlay}>{isPlaying ? "⏸" : "▶"}</button>
        <button
          onClick={() =>
            setCurrentIndex(currentIndex < songs.length - 1 ? currentIndex + 1 : 0)
          }
        >
          ⏭
        </button>

        <input
          type="range"
          min={0}
          max={100}
          value={isNaN(progress) ? 0 : progress}
          step={0.1}
          onChange={handleSeek}
        />
      </div>

      <audio ref={audioRef} onTimeUpdate={handleTimeUpdate} onEnded={handleEnded} />
    </div>
  );
}
