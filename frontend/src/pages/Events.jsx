import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../layouts/Layout";

import {
  getAllEvents,
  deleteEvent,
  generateSeats,
} from "../services/eventService";

function Events() {

  const [events, setEvents] = useState([]);

  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const isAdmin = user?.role === "admin";

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = async () => {
    const data = await getAllEvents();
    setEvents(data.events);
  };

  const handleDelete = async (id) => {

    if (!window.confirm("Delete this event?")) return;

    await deleteEvent(id);

    alert("Event Deleted");

    loadEvents();
  };

  const handleGenerateSeats = async (id) => {

    try {

      const data = await generateSeats(id);

      alert(data.message);

    } catch (err) {

      alert(err.response?.data?.message);

    }

  };

  return (

    <Layout>

      <div className="container py-5">

        <h2 className="fw-bold text-center mb-5">

          Available Events

        </h2>

        <div className="row">

          {events.map((event) => (

            <div
              className="col-lg-4 mb-4"
              key={event._id}
            >

              <div className="card shadow border-0 h-100">

                <div className="card-body">

                  <span className="badge bg-success mb-3">

                    {event.status}

                  </span>

                  <h4>{event.title}</h4>

                  <p>{event.description}</p>

                  <hr />

                  <p>

                    <strong>Venue :</strong>

                    {event.venue}

                  </p>

                  <p>

                    <strong>Date :</strong>

                    {new Date(event.date).toLocaleDateString()}

                  </p>

                  <p>

                    <strong>Seats :</strong>

                    {event.availableSeats}

                  </p>

                  <h3 className="text-success">

                    ₹ {event.ticketPrice}

                  </h3>

                  {!isAdmin ? (

                    <button
                      className="btn btn-success w-100 mt-3"
                      onClick={() =>
                        navigate(`/seat/${event._id}`)
                      }
                    >

                      Book Ticket

                    </button>

                  ) : (

                    <>

                      <button
                        className="btn btn-primary w-100 mt-3"
                        onClick={() =>
                          handleGenerateSeats(event._id)
                        }
                      >

                        Generate Seats

                      </button>

                      <button
                        className="btn btn-danger w-100 mt-2"
                        onClick={() =>
                          handleDelete(event._id)
                        }
                      >

                        Delete Event

                      </button>

                    </>

                  )}

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </Layout>

  );

}

export default Events;