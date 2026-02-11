export default function ViewToggle({ view, setView }) {
  return (
    <div className="view-toggle">
      <button
        className={view === "table" ? "active" : ""}
        onClick={() => setView("table")}
      >
        📋 Table View
      </button>

      <button
        className={view === "grid" ? "active" : ""}
        onClick={() => setView("grid")}
      >
        🎵 Grid View
      </button>
    </div>
  );
}
