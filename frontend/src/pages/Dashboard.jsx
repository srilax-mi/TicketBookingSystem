import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Layout from "../layouts/Layout";
import axios from "axios";

function UserDashboard() {
  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  const [wallet, setWallet] = useState(0);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const walletRes = await axios.get(
        "http://localhost:5000/api/wallet/balance",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setWallet(walletRes.data.wallet.balance);

      const bookingRes = await axios.get(
        "http://localhost:5000/api/bookings/my-bookings",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setBookings(bookingRes.data.bookings);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="container py-5">

        {/* Welcome */}

        <div className="card border-0 shadow rounded-4 mb-5">

          <div className="card-body p-5">

            <h2 className="fw-bold text-success">
              Welcome, {user?.name}
            </h2>

            <p className="text-muted mb-0">
              Manage your bookings, wallet and explore upcoming events.
            </p>

          </div>

        </div>

        {/* Dashboard Cards */}

        <div className="row">

          <div className="col-md-4 mb-4">

            <div className="card border-0 shadow h-100 text-center">

              <div className="card-body">

                <i className="bi bi-wallet2 fs-1 text-success"></i>

                <h5 className="mt-3">
                  Wallet Balance
                </h5>

                <h2 className="text-success">

                  {loading ? "..." : `₹ ${wallet}`}

                </h2>

              </div>

            </div>

          </div>

          <div className="col-md-4 mb-4">

            <div className="card border-0 shadow h-100 text-center">

              <div className="card-body">

                <i className="bi bi-ticket-perforated fs-1 text-primary"></i>

                <h5 className="mt-3">
                  Total Bookings
                </h5>

                <h2 className="text-primary">

                  {bookings.length}

                </h2>

              </div>

            </div>

          </div>

          <div className="col-md-4 mb-4">

            <div className="card border-0 shadow h-100 text-center">

              <div className="card-body">

                <i className="bi bi-calendar-event fs-1 text-warning"></i>

                <h5 className="mt-3">
                  Available Events
                </h5>

                <h2 className="text-warning">
                  Explore
                </h2>

              </div>

            </div>

          </div>

        </div>

        {/* Quick Actions */}

        <div className="card border-0 shadow rounded-4 mb-5">

          <div className="card-header bg-success text-white">

            Quick Actions

          </div>

          <div className="card-body">

            <div className="row">

              <div className="col-md-4 mb-3">

                <Link
                  to="/events"
                  className="btn btn-success w-100"
                >
                  View Events
                </Link>

              </div>

              <div className="col-md-4 mb-3">

                <Link
                  to="/wallet"
                  className="btn btn-primary w-100"
                >
                  Wallet Payment
                </Link>

              </div>

              <div className="col-md-4 mb-3">

                <Link
                  to="/bookings"
                  className="btn btn-dark w-100"
                >
                  My Bookings
                </Link>

              </div>

            </div>

          </div>

        </div>

        {/* Recent Bookings */}

        <div className="card border-0 shadow rounded-4">

          <div className="card-header bg-success text-white">

            Recent Bookings

          </div>

          <div className="card-body">

            {bookings.length === 0 ? (

              <div className="alert alert-warning mb-0">

                No bookings available.

              </div>

            ) : (

              <div className="table-responsive">

                <table className="table table-hover">

                  <thead className="table-light">

                    <tr>

                      <th>Event</th>

                      <th>Seat</th>

                      <th>Amount</th>

                      <th>Status</th>

                    </tr>

                  </thead>

                  <tbody>

                    {bookings.map((booking) => (

                      <tr key={booking._id}>

                        <td>{booking.event.title}</td>

                        <td>{booking.seat.seatNumber}</td>

                        <td>₹ {booking.amount}</td>

                        <td>

                          <span
                            className={`badge ${
                              booking.status === "Booked"
                                ? "bg-success"
                                : "bg-danger"
                            }`}
                          >
                            {booking.status}
                          </span>

                        </td>

                      </tr>

                    ))}

                  </tbody>

                </table>

              </div>

            )}

          </div>

        </div>

      </div>
    </Layout>
  );
}

export default UserDashboard;