import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const auth = useAuth();
  const navigate = useNavigate();

  // ✅ Prevent crash if context is not available
  const token = auth?.token;
  const setToken = auth?.setToken;

  const handleLogout = () => {
    localStorage.removeItem("token");

    if (setToken) {
      setToken(null);
    }

    navigate("/login");
  };

  return (
    <nav className="navbar">
      <h2 className="logo">Movie App</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>

        {token ? (
          <>
            <Link to="/favorites">Favorites</Link>
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
 