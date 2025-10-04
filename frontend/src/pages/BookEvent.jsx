import React, { useState } from "react";
import axios from "axios";
import "./BookEvent.css";

const BookEvent = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    event: "",
    date: "",
    guests: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:8080/api/bookings", formData, {
        headers: { "Content-Type": "application/json" },
      });
      console.log("Booking Data:", response.data);
      alert("✅ Event booked successfully!");
      setFormData({ name: "", email: "", event: "", date: "", guests: "" });
    } catch (error) {
      console.error("Error booking event:", error);
      alert("❌ Failed to book event. Check console for details.");
    }
  };

  return (
    <div className="book-event-container">
      <h2>Book Your Event</h2>
      <div className="book-event-card">
        <form onSubmit={handleSubmit}>
          <label>Name:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label>Event Type:</label>
          <select name="event" value={formData.event} onChange={handleChange} required>
            <option value="">Select Event</option>
            <option value="Birthday">Birthday</option>
            <option value="Wedding">Wedding</option>
            <option value="Conference">Conference</option>
          </select>

          <label>Date:</label>
          <input type="date" name="date" value={formData.date} onChange={handleChange} required />

          <label>Number of Guests:</label>
          <input
            type="number"
            name="guests"
            value={formData.guests}
            onChange={handleChange}
            required
            min="1"
          />

          <button type="submit">Book Event</button>
        </form>
      </div>
    </div>
  );
};

export default BookEvent;
