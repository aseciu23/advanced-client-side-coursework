
import { Link, NavLink } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

function Navbar() {
  const username = useAuthStore((state) => state.username);
  const logout = useAuthStore((state) => state.logout);

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">
        ReelTrack<span>.</span>
      </Link>

      <div className="navbar-links">
        <NavLink to="/">Dashboard</NavLink>
        <NavLink to="/movies">My Movies</NavLink>
      </div>

      <div className="navbar-user">
        <span>Welcome, {username || "Guest"}</span>

        <button onClick={logout}>
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
