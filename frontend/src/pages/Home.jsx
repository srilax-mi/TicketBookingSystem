import Layout from "../layouts/Layout";

import hero from "../assets/images/hero.jpg";
import about from "../assets/images/about.jpg";
import movie from "../assets/images/movie.jpg";
import concert from "../assets/images/concert.jpg";
import sports from "../assets/images/sports.jpg";

function Home() {
  return (
    <Layout>
      {/* Hero */}
      <section className="container py-5">

        <div className="row align-items-center">

          <div className="col-lg-6">

            <span className="badge bg-success mb-3">
              MERN Ticket Booking System
            </span>

            <h1 className="display-4 fw-bold mb-3">
              Book Your Favourite Events Online
            </h1>

            <p className="lead text-muted">
              Movies • Concerts • Sports • Theatre
            </p>

            <p>
              TicketBook is an online event booking platform where users can
              explore events, reserve seats, manage wallet balance and view
              booking history through a simple and secure interface.
            </p>

            <a
              href="/events"
              className="btn btn-success btn-lg mt-3"
            >
              Explore Events
            </a>

          </div>

          <div className="col-lg-6 text-center">

            <img
              src={hero}
              alt="Hero"
              className="img-fluid rounded-4 shadow"
            />

          </div>

        </div>

      </section>

      {/* Statistics */}

      <section className="container py-5">

        <div className="row text-center">

          <div className="col-md-4 mb-4">

            <div className="card shadow border-0 p-4 h-100">

              <h2 className="text-success fw-bold">
                100+
              </h2>

              <p className="mb-0">
                Available Seats
              </p>

            </div>

          </div>

          <div className="col-md-4 mb-4">

            <div className="card shadow border-0 p-4 h-100">

              <h2 className="text-success fw-bold">
                50+
              </h2>

              <p className="mb-0">
                Events
              </p>

            </div>

          </div>

          <div className="col-md-4 mb-4">

            <div className="card shadow border-0 p-4 h-100">

              <h2 className="text-success fw-bold">
                24/7
              </h2>

              <p className="mb-0">
                Support
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* Featured Events */}

      <section className="container py-5">

        <h2 className="text-center fw-bold mb-5">
          Featured Events
        </h2>

        <div className="row">

          <div className="col-md-4 mb-4">

            <div className="card shadow border-0 h-100">

              <img
                src={movie}
                className="card-img-top"
                style={{ height: "230px", objectFit: "cover" }}
                alt="Movie"
              />

              <div className="card-body">

                <h5>Movie Shows</h5>

                <p className="text-muted">
                  Book tickets for the latest movies with real-time seat
                  availability.
                </p>

              </div>

            </div>

          </div>

          <div className="col-md-4 mb-4">

            <div className="card shadow border-0 h-100">

              <img
                src={concert}
                className="card-img-top"
                style={{ height: "230px", objectFit: "cover" }}
                alt="Concert"
              />

              <div className="card-body">

                <h5>Music Concerts</h5>

                <p className="text-muted">
                  Reserve your seats for live concerts and entertainment events.
                </p>

              </div>

            </div>

          </div>

          <div className="col-md-4 mb-4">

            <div className="card shadow border-0 h-100">

              <img
                src={sports}
                className="card-img-top"
                style={{ height: "230px", objectFit: "cover" }}
                alt="Sports"
              />

              <div className="card-body">

                <h5>Sports Events</h5>

                <p className="text-muted">
                  Enjoy live sports by booking your preferred seats in advance.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* About */}

      <section className="container py-5">

        <div className="row align-items-center">

          <div className="col-lg-6 mb-4">

            <img
              src={about}
              className="img-fluid rounded-4 shadow"
              alt="About"
            />

          </div>

          <div className="col-lg-6">

            <h2 className="fw-bold mb-4">
              About TicketBook
            </h2>

            <p>
              TicketBook is a MERN Stack based online ticket booking system
              developed to simplify the event booking process. Users can browse
              events, select seats, manage wallet balance, book tickets and
              view booking history through a secure platform.
            </p>

            <div className="row mt-4">

              <div className="col-6 mb-3">

                <div className="border rounded-3 p-3 text-center">

                  <i className="bi bi-ticket-perforated-fill fs-2 text-success"></i>

                  <h6 className="mt-2">
                    Easy Booking
                  </h6>

                </div>

              </div>

              <div className="col-6 mb-3">

                <div className="border rounded-3 p-3 text-center">

                  <i className="bi bi-wallet2 fs-2 text-success"></i>

                  <h6 className="mt-2">
                    Secure Wallet
                  </h6>

                </div>

              </div>

              <div className="col-6">

                <div className="border rounded-3 p-3 text-center">

                  <i className="bi bi-grid-3x3-gap-fill fs-2 text-success"></i>

                  <h6 className="mt-2">
                    Seat Selection
                  </h6>

                </div>

              </div>

              <div className="col-6">

                <div className="border rounded-3 p-3 text-center">

                  <i className="bi bi-clock-history fs-2 text-success"></i>

                  <h6 className="mt-2">
                    Booking History
                  </h6>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>
    </Layout>
  );
}

export default Home;