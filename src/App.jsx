import Sidebar from "./components/Sidebar";
import Routing from "./routing/Routing";
import "./styles/app.css";

function App() {
  return (
    <div className="app-layout">
      <Sidebar />
      <div className="page-content">

        <Routing />
      </div>
    </div>
  );
}

export default App;

