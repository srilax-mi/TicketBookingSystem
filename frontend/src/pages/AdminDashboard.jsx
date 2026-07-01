import { useEffect, useState } from "react";
import Layout from "../layouts/Layout";
import { getDashboard } from "../services/adminService";

function AdminDashboard() {

  const [dashboard, setDashboard] = useState(null);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const data = await getDashboard();
      setDashboard(data.dashboard);
    } catch (error) {
      console.log(error);
      alert("Unable to load dashboard");
    }
  };

  if (!dashboard) {
    return (
      <Layout>
        <div className="container py-5 text-center">
          <div className="spinner-border text-success"></div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>

      <div className="container py-5">

        <h2 className="fw-bold mb-5">
          Admin Dashboard
        </h2>

        <div className="row">

          <div className="col-lg-3 mb-4">

            <div className="card border-0 shadow text-center p-4">

              <h1 className="text-success">
                {dashboard.totalUsers}
              </h1>

              <h5>Total Users</h5>

            </div>

          </div>

          <div className="col-lg-3 mb-4">

            <div className="card border-0 shadow text-center p-4">

              <h1 className="text-primary">
                {dashboard.totalEvents}
              </h1>

              <h5>Total Events</h5>

            </div>

          </div>

          <div className="col-lg-3 mb-4">

            <div className="card border-0 shadow text-center p-4">

              <h1 className="text-warning">
                {dashboard.totalBookings}
              </h1>

              <h5>Total Bookings</h5>

            </div>

          </div>

          <div className="col-lg-3 mb-4">

            <div className="card border-0 shadow text-center p-4">

              <h1 className="text-danger">
                ₹ {dashboard.revenue}
              </h1>

              <h5>Total Revenue</h5>

            </div>

          </div>

        </div>

        <div className="row mt-3">

          <div className="col-lg-6 mb-4">

            <div className="card shadow border-0 p-4">

              <h4>Total Admins</h4>

              <h2 className="text-success">
                {dashboard.totalAdmins}
              </h2>

            </div>

          </div>

          <div className="col-lg-6 mb-4">

            <div className="card shadow border-0 p-4">

              <h4>Total Wallet Balance</h4>

              <h2 className="text-success">
                ₹ {dashboard.walletBalance}
              </h2>

            </div>

          </div>

        </div>

      </div>

    </Layout>
  );
}

export default AdminDashboard;