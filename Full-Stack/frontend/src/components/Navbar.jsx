import { NavLink } from "react-router-dom";

function NavBar({ isAuthenticated, isAdmin, username, onLogout }) {
  const linkStyle = ({ isActive }) => ({
    fontWeight: isActive ? "bold" : "normal",
  });

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3">
      <NavLink className="navbar-brand" to={isAuthenticated ? "/home" : "/"}>
        Champions
      </NavLink>

      <div className="collapse navbar-collapse show">
        {isAuthenticated ? (
          <>
            <ul className="navbar-nav me-auto">
              <li className="nav-item">
                <NavLink className="nav-link" to="/home" style={linkStyle}>
                  Home
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink className="nav-link" to="/list" style={linkStyle}>
                  List Champions
                </NavLink>
              </li>

              {isAdmin && (
                <li className="nav-item">
                  <NavLink className="nav-link" to="/add" style={linkStyle}>
                    Add Champion
                  </NavLink>
                </li>
              )}

              <li className="nav-item">
                <NavLink className="nav-link" to="/contact" style={linkStyle}>
                  Contact
                </NavLink>
              </li>
            </ul>

            <div className="d-flex align-items-center gap-3">
              <span className="navbar-text text-white">{username}</span>
              <button
                className="btn btn-outline-light btn-sm"
                onClick={onLogout}
              >
                Logout
              </button>
            </div>
          </>
        ) : (
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <NavLink className="nav-link" to="/" style={linkStyle}>
                Login
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/register" style={linkStyle}>
                Créer un compte
              </NavLink>
            </li>
          </ul>
        )}
      </div>
    </nav>
  );
}

export default NavBar;