import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-dark text-white mt-5">

      <div className="container py-5">

        <div className="row">

          <div className="col-lg-4 mb-4">

            <h3 className="fw-bold text-success">
              TicketBook
            </h3>

            <p className="mt-3">
              TicketBook is a MERN Stack based online ticket booking
              system that allows users to browse events, reserve seats,
              manage wallet payments and view booking history.
            </p>

          </div>

          <div className="col-lg-2 mb-4">

            <h5>Quick Links</h5>

            <ul className="list-unstyled">

              <li>
                <Link
                  className="text-white text-decoration-none"
                  to="/"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  className="text-white text-decoration-none"
                  to="/events"
                >
                  Events
                </Link>
              </li>

              <li>
                <Link
                  className="text-white text-decoration-none"
                  to="/wallet"
                >
                  Wallet
                </Link>
              </li>

            </ul>

          </div>

          <div className="col-lg-3 mb-4">

            <h5>Contact</h5>

            <p>Email</p>

            <p>
              support@ticketbook.com
            </p>

            <p>
              Kochi, Kerala
            </p>

          </div>

          <div className="col-lg-3 mb-4">

            <h5>Follow Us</h5>

            <div className="d-flex gap-3 mt-3">

              <i className="bi bi-facebook fs-4"></i>

              <i className="bi bi-instagram fs-4"></i>

              <i className="bi bi-twitter-x fs-4"></i>

              <i className="bi bi-linkedin fs-4"></i>

            </div>

          </div>

        </div>

        <hr />

        <div className="text-center">

          © 2026 TicketBook | MERN Stack Ticket Booking System

        </div>

      </div>

    </footer>
  );
}

export default Footer;