import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Events from "./pages/Events";
import Wallet from "./pages/Wallet";
import Bookings from "./pages/Bookings";
import AdminDashboard from "./pages/AdminDashboard";
import SeatBooking from "./pages/SeatBooking";
import CreateEvent from "./pages/CreateEvent";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />

      <Route path="/dashboard" element={<Dashboard />} />

      <Route path="/events" element={<Events />} />

      <Route path="/wallet" element={<Wallet />} />

      <Route path="/bookings" element={<Bookings />} />

      <Route path="/admin" element={<AdminDashboard />} />

      <Route path="/seat/:eventId" element={<SeatBooking />} />

      <Route
        path="/create-event"
        element={<CreateEvent />}
      />
      <Route
        path="*"
        element={<NotFound />}
      />
    </Routes>
  );
}

export default App;