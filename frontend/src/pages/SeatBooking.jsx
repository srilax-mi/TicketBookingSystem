import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Layout from "../layouts/Layout";
import { getSeats, bookTicket } from "../services/bookingService";

function SeatBooking() {
  const { eventId } = useParams();
  const navigate = useNavigate();

  const [seats, setSeats] = useState([]);
  const [selectedSeat, setSelectedSeat] = useState("");
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState(false);

  useEffect(() => {
    loadSeats();
  }, []);

  const loadSeats = async () => {
    try {
      const data = await getSeats(eventId);
      setSeats(data.seats);
    } catch (error) {
      console.log(error);
      alert("Unable to load seats");
    } finally {
      setLoading(false);
    }
  };

  const handleBooking = async () => {
    if (!selectedSeat) {
      alert("Please select a seat.");
      return;
    }

    try {
      setBooking(true);

      const data = await bookTicket(eventId, selectedSeat);

      alert(data.message);

      navigate("/bookings");
    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
          "Booking Failed"
      );
    } finally {
      setBooking(false);
    }
  };

  return (
    <Layout>
      <div className="container py-5">

        <h2 className="fw-bold mb-2">
          Seat Booking
        </h2>

        <p className="text-muted">
          Select one available seat.
        </p>

        <div className="mb-4">

          <span className="badge bg-success me-2">
            Available
          </span>

          <span className="badge bg-danger me-2">
            Booked
          </span>

          <span className="badge bg-warning text-dark">
            Selected
          </span>

        </div>

        {loading ? (

          <div className="text-center">
            <div className="spinner-border text-success"></div>
          </div>

        ) : (

          <div className="row">

            {seats.map((seat) => {

              const booked =
                seat.isBooked ||
                seat.status === "BOOKED";

              const selected =
                selectedSeat === seat.seatNumber;

              return (

                <div
                  key={seat._id}
                  className="col-3 col-md-2 col-lg-1 mb-3"
                >

                  <button
                    disabled={booked}
                    onClick={() =>
                      setSelectedSeat(
                        seat.seatNumber
                      )
                    }
                    className={`btn w-100 ${
                      booked
                        ? "btn-danger"
                        : selected
                        ? "btn-warning"
                        : "btn-success"
                    }`}
                  >
                    {seat.seatNumber}
                  </button>

                </div>

              );
            })}

          </div>

        )}

        <hr />

        <h5>

          Selected Seat :

          <span className="text-success ms-2">
            {selectedSeat || "None"}
          </span>

        </h5>

        <button
          className="btn btn-success btn-lg mt-3"
          disabled={!selectedSeat || booking}
          onClick={handleBooking}
        >
          {booking
            ? "Booking..."
            : "Confirm Booking"}
        </button>

      </div>
    </Layout>
  );
}

export default SeatBooking;