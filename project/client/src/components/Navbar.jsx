import { Link, NavLink, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth.js";

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="navbar">
      <Link to="/" className="brand">
        MERN Secure Portal
      </Link>

      <nav className="nav-links">
        <NavLink to="/">Public</NavLink>
        {isAuthenticated && <NavLink to="/information">Information</NavLink>}
        {user?.role === "admin" && <NavLink to="/admin/users">Manage Users</NavLink>}
        {user?.role === "admin" && <NavLink to="/admin/audit-logs">Audit Logs</NavLink>}
        {!isAuthenticated && <NavLink to="/login">Login</NavLink>}
        {!isAuthenticated && <NavLink to="/register">Register</NavLink>}

        {isAuthenticated && (
          <button type="button" className="ghost-button" onClick={handleLogout}>
            Logout
          </button>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
