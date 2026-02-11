import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Library from "../pages/Library";
import Playlist from "../pages/Playlist";

const Routing = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/library" element={<Library />} />
      <Route path="/playlist" element={<Playlist />} />
      
    </Routes>
  );
};

export default Routing;
