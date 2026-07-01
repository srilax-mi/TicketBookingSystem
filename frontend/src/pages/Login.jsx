import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const loginUser = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        formData
      );

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      alert("Login Successful");

      if (res.data.user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/dashboard");
      }
    } catch (err) {
      alert(
        err.response?.data?.message || "Login Failed"
      );
    }
  };

  return (
    <div
      className="container d-flex justify-content-center align-items-center"
      style={{ minHeight: "90vh" }}
    >
      <div
        className="card shadow-lg border-0 p-4"
        style={{
          width: "430px",
          borderRadius: "20px",
        }}
      >
        <h2
          className="text-center text-success fw-bold mb-4"
        >
          Login
        </h2>

        <form onSubmit={loginUser}>

          <div className="mb-3">

            <label>Email</label>

            <input
              type="email"
              className="form-control"
              name="email"
              onChange={handleChange}
              required
            />

          </div>

          <div className="mb-3">

            <label>Password</label>

            <input
              type="password"
              className="form-control"
              name="password"
              onChange={handleChange}
              required
            />

          </div>

          <button
            className="btn btn-success w-100"
          >
            Login
          </button>

        </form>

        <p className="text-center mt-3">

          Don't have an account?

          <Link
            to="/register"
            className="ms-2"
          >
            Register
          </Link>

        </p>

      </div>
    </div>
  );
}

export default Login;