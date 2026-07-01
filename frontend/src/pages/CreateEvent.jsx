import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../layouts/Layout";
import axios from "axios";

function CreateEvent() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    venue: "",
    date: "",
    totalSeats: "",
    ticketPrice: ""
  });

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await axios.post(
        "http://localhost:5000/api/events",
        form,
        {
          headers: {
            Authorization:
              `Bearer ${localStorage.getItem("token")}`
          }
        }
      );

      alert("Event Created");

      navigate("/events");

    } catch (err) {

      alert(err.response?.data?.message);

    }

  };

  return (

    <Layout>

      <div className="container py-5">

        <div className="card shadow border-0">

          <div className="card-body p-4">

            <h2 className="mb-4">
              Create Event
            </h2>

            <form onSubmit={handleSubmit}>

              <input
                className="form-control mb-3"
                placeholder="Title"
                name="title"
                onChange={handleChange}
                required
              />

              <textarea
                className="form-control mb-3"
                placeholder="Description"
                name="description"
                onChange={handleChange}
                required
              />

              <input
                className="form-control mb-3"
                placeholder="Venue"
                name="venue"
                onChange={handleChange}
                required
              />

              <input
                className="form-control mb-3"
                type="datetime-local"
                name="date"
                onChange={handleChange}
                required
              />

              <input
                className="form-control mb-3"
                type="number"
                placeholder="Total Seats"
                name="totalSeats"
                onChange={handleChange}
                required
              />

              <input
                className="form-control mb-4"
                type="number"
                placeholder="Ticket Price"
                name="ticketPrice"
                onChange={handleChange}
                required
              />

              <button
                className="btn btn-success w-100"
              >
                Create Event
              </button>

            </form>

          </div>

        </div>

      </div>

    </Layout>

  );

}

export default CreateEvent;