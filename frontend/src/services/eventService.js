import axios from "axios";

const API = "http://localhost:5000/api/events";
const ADMIN = "http://localhost:5000/api/admin";
const SEAT = "http://localhost:5000/api/seats";

const getToken = () => localStorage.getItem("token");

const config = {
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
};

export const getAllEvents = async () => {
  const res = await axios.get(API);
  return res.data;
};

export const deleteEvent = async (id) => {
  const res = await axios.delete(
    `${ADMIN}/event/${id}`,
    config
  );

  return res.data;
};

export const generateSeats = async (eventId) => {
  const res = await axios.post(
    `${SEAT}/generate/${eventId}`,
    {},
    config
  );

  return res.data;
};