import axios from "axios";

const API = "http://localhost:5000/api/admin";

const getToken = () => localStorage.getItem("token");

const config = () => ({
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
});

export const getDashboard = async () => {
  const res = await axios.get(
    `${API}/dashboard`,
    config()
  );

  return res.data;
};

export const getUsers = async () => {
  const res = await axios.get(
    `${API}/users`,
    config()
  );

  return res.data;
};

export const getBookings = async () => {
  const res = await axios.get(
    `${API}/bookings`,
    config()
  );

  return res.data;
};

export const deleteEvent = async (id) => {
  const res = await axios.delete(
    `${API}/event/${id}`,
    config()
  );

  return res.data;
};