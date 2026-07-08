import { useState } from "react";
import { useNavigate } from "react-router-dom";

import API from "../services/api";
import "../styles/Login.css";

function Signup() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleSignup = async () => {

    try {

      await API.post("/signup", form);

      alert("Account Created");

      navigate("/");

    } catch (error) {

      alert("Signup Failed");

    }
  };

  return (
    <div className="container">

      <h1>Teacher Signup</h1>

      <input
        placeholder="Name"
        onChange={(e) =>
          setForm({
            ...form,
            name: e.target.value
          })
        }
      />

      <input
        placeholder="Email"
        onChange={(e) =>
          setForm({
            ...form,
            email: e.target.value
          })
        }
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) =>
          setForm({
            ...form,
            password: e.target.value
          })
        }
      />

      <button onClick={handleSignup}>
        Register
      </button>

    </div>
  );
}

export default Signup;