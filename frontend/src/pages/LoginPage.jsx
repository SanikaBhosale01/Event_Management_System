// src/pages/LoginPage.jsx
import React, { useState, useContext } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import "./Auth.css";

function LoginPage() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await axios.post("http://localhost:8080/api/auth/login", form);
      if (res.data && res.data.success) {
        login({ email: res.data.email, name: res.data.name });
        navigate("/"); // go to Home
      } else {
        setError(res.data?.message || "Invalid credentials");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="auth-container">
      <h2 style={{textAlign:"left", paddingLeft:"150px"}}>Login</h2><br></br>
      {error && <p className="error">{error}</p>}
      <form className="auth-form" onSubmit={handleSubmit}>
        <label>Email: <br></br>
          <input name="email" type="email" value={form.email} onChange={handleChange} required />
        </label>
        <label>Password:
          <input name="password" type="password" value={form.password} onChange={handleChange} required />
        </label>
        <button type="submit">Login</button>
      </form><br></br>
      <p style={{textAlign:"left"}}>Don't have an account? <Link to="/register">Register here</Link></p>
    </div>
  );
}

export default LoginPage;
