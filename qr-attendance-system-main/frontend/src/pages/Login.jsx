import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import API from "../services/api";

import "../styles/Login.css";

import loginBanner from "../assets/login-banner.jpg";

function Login() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const handleLogin = async () => {

    try {

      await API.post(
        "/login",
        form
      );

      alert("Login Successful");

      navigate("/dashboard");

    } catch (error) {

      console.log(error);

      alert("Login Failed");

    }
  };

  return (

    <div className="auth-container">

      <div className="login-image">

        <img
          src={loginBanner}
          alt="QR Attendance System"
        />

      </div>

      <div className="login-container">

        <h1>
          Smart QR Attendance
        </h1>

        <h2>
          Teacher Login
        </h2>

        <input
          type="email"
          placeholder="Enter Email"
          value={form.email}
          onChange={(e) =>
            setForm({
              ...form,
              email: e.target.value
            })
          }
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={form.password}
          onChange={(e) =>
            setForm({
              ...form,
              password: e.target.value
            })
          }
        />

        <button
          onClick={handleLogin}
        >
          Login
        </button>

        <p>

          New Teacher?{" "}

          <Link to="/signup">
            Signup
          </Link>

        </p>

      </div>

    </div>

  );
}

export default Login;