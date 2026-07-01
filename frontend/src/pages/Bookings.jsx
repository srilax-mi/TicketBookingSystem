import { useEffect, useState } from "react";
import Layout from "../layouts/Layout";
import {
  getBookings,
  cancelBooking,
} from "../services/bookingService";

function Bookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = async () => {
    try {
      const data = await getBookings();
      setBookings(data.bookings);
    } catch (error) {
      console.log(error);
      alert("Unable to load bookings");
    } finally {
      setLoading(false);
    }
  };

  const handleCancelBooking = async (id) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmCancel) return;

    try {
      const data = await cancelBooking(id);

      alert(data.message);

      loadBookings();
    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
          "Cancellation Failed"
      );
    }
  };

  return (
    <Layout>
      <div className="container py-5">

        <div className="d-flex justify-content-between align-items-center mb-4">

          <h2 className="fw-bold">
            My Bookings
          </h2>

          <span className="badge bg-success fs-6">
            {bookings.length} Booking(s)
          </span>

        </div>

        <div className="card shadow border-0 rounded-4">

          <div className="card-body">

            {loading ? (

              <div className="text-center py-5">
                <div className="spinner-border text-success"></div>
              </div>

            ) : bookings.length === 0 ? (

              <div className="alert alert-warning text-center">
                No Bookings Found
              </div>

            ) : (

              <div className="table-responsive">

                <table className="table table-hover align-middle">

                  <thead className="table-success">

                    <tr>

                      <th>Event</th>

                      <th>Seat</th>

                      <th>Amount</th>

                      <th>Status</th>

                      <th>Date</th>

                      <th>Action</th>

                    </tr>

                  </thead>

                  <tbody>

                    {bookings.map((booking) => (

                      <tr key={booking._id}>

                        <td>
                          <strong>
                            {booking.event.title}
                          </strong>
                        </td>

                        <td>
                          {booking.seat.seatNumber}
                        </td>

                        <td>
                          ₹ {booking.amount}
                        </td>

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

                        <td>
                          {new Date(
                            booking.createdAt
                          ).toLocaleDateString()}
                        </td>

                        <td>

                          {booking.status === "Booked" ? (

                            <button
                              className="btn btn-sm btn-danger"
                              onClick={() =>
                                handleCancelBooking(
                                  booking._id
                                )
                              }
                            >
                              Cancel
                            </button>

                          ) : (

                            <button
                              className="btn btn-sm btn-secondary"
                              disabled
                            >
                              Cancelled
                            </button>

                          )}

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

export default Bookings;