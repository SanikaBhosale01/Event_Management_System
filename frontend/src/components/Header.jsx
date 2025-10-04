// src/components/Header.jsx
import React, { useContext } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import "./Header.css";

function Header() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

 // src/components/Header.jsx (only body part shown)
return (
  <header className="site-header">
    <div className="header-inner">                {/* <-- new inner wrapper */}
      <div className="header-left">
        <Link to="/" className="logo">Event Management</Link>
      </div>

      <nav className="header-nav">
        {user ? (
          <>
            <NavLink to="/" className="nav-item">Home</NavLink>
            <NavLink to="/upcomingevent" className="nav-item">Upcoming</NavLink>
            <NavLink to="/addevents" className="nav-item">Add Event</NavLink>
            <NavLink to="/myregistrations" className="nav-item">My Registrations</NavLink>
            <NavLink to="/eventdetails" className="nav-item">Event Details</NavLink>
            <span className="welcome">Hi, {user.name || user.email}</span>
            <button className="logout-btn" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <NavLink to="/login" className="nav-item">Login</NavLink>
            <NavLink to="/register" className="nav-item">Register</NavLink>
          </>
        )}
      </nav>
    </div>
  </header>
);
}
export default Header;
