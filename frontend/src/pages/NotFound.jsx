import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div
      className="container d-flex flex-column justify-content-center align-items-center"
      style={{ minHeight: "80vh" }}
    >

      <h1
        className="display-1 fw-bold text-success"
      >
        404
      </h1>

      <h3>
        Page Not Found
      </h3>

      <p className="text-muted">
        The page you are looking for doesn't exist.
      </p>

      <Link
        to="/"
        className="btn btn-success mt-3"
      >
        Back To Home
      </Link>

    </div>
  );
}

export default NotFound;