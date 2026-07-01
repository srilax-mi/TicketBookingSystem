import { Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      setUser(null);
    }
  }, [location]);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-success shadow sticky-top">
      <div className="container">

        <Link className="navbar-brand fw-bold fs-3" to="/">
          TicketBook
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className="collapse navbar-collapse"
          id="navbarNav"
        >

          <ul className="navbar-nav mx-auto">

            <li className="nav-item">
              <Link className="nav-link" to="/">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/events">
                Events
              </Link>
            </li>

            {user && user.role === "user" && (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/wallet">
                    Wallet
                  </Link>
                </li>

                <li className="nav-item">
                  <Link className="nav-link" to="/bookings">
                    My Bookings
                  </Link>
                </li>

                <li className="nav-item">
                  <Link className="nav-link" to="/dashboard">
                    Dashboard
                  </Link>
                </li>
              </>
            )}

            {user && user.role === "admin" && (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/admin">
                    Admin Dashboard
                  </Link>
                </li>

                <li className="nav-item">
                  <Link className="nav-link" to="/create-event">
                    Create Event
                  </Link>
                </li>
              </>
            )}

          </ul>

          {!user ? (

            <div>

              <Link
                to="/login"
                className="btn btn-light me-2"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="btn btn-dark"
              >
                Register
              </Link>

            </div>

          ) : (

            <div className="d-flex align-items-center">

              <span className="text-white me-3">

                Welcome,

                <strong className="ms-1">
                  {user.name}
                </strong>

              </span>

              <button
                className="btn btn-danger"
                onClick={logout}
              >
                Logout
              </button>

            </div>

          )}

        </div>

      </div>
    </nav>
  );
}

export default Navbar;