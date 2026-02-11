import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { SongProvider } from "./context/SongContext";
import App from "./App";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <SongProvider>
      <App />
    </SongProvider>
  </BrowserRouter>
);
