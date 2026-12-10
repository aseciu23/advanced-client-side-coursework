
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

function MainLayout() {
  return (
    <div className="app-layout">
      <Navbar />

      <main className="main-content">
        <Outlet />
      </main>

      <footer className="app-footer">
        <p>© 2026 ReelTrack. Your movies. Your collection.</p>
      </footer>
    </div>
  );
}

export default MainLayout;
