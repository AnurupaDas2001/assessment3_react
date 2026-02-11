import { NavLink } from "react-router-dom";
import "../styles/sidebar.css";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <h2 className="logo">🎵 AnurupaMusic</h2>

      <nav>
        <NavLink to="/" className="nav-item">
          🏠 Home
        </NavLink>

        <NavLink to="/library" className="nav-item">
          📚 Library
        </NavLink>

        <NavLink to="/playlist" className="nav-item">
          🎶 Playlist
        </NavLink>

        
      </nav>
    </div>
  );
}
