import axios from "axios";

const API = "http://localhost:5000/api";

const getToken = () => localStorage.getItem("token");

const config = () => ({
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
});

export const getBookings = async () => {
  const res = await axios.get(
    `${API}/bookings/my-bookings`,
    config()
  );

  return res.data;
};

export const getSeats = async (eventId) => {
  const res = await axios.get(
    `${API}/seats/${eventId}`
  );

  return res.data;
};

export const bookTicket = async (
  eventId,
  seatNumber
) => {
  const res = await axios.post(
    `${API}/bookings`,
    {
      eventId,
      seatNumber,
    },
    config()
  );

  return res.data;
};

export const cancelBooking = async (
  bookingId
) => {
  const res = await axios.put(
    `${API}/bookings/cancel/${bookingId}`,
    {},
    config()
  );

  return res.data;
};