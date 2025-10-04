import React, { useState, useEffect } from "react";
import axios from "axios";
import "./EventDetails.css";

function EventDetails() {
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    guests: "",
  });

  useEffect(() => {
    axios.get("http://localhost:8080/api/events")
      .then(res => setEvents(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedEvent) return;

    try {
      // ✅ Use correct endpoint to match Spring Boot
      await axios.post("http://localhost:8080/api/event-bookings", {
        eventId: selectedEvent.id,
        name: formData.name,
        email: formData.email,
        guests: parseInt(formData.guests),
      });

      alert("Booking confirmed and saved in database!");
      setFormData({ name: "", email: "", guests: "" });
      setSelectedEvent(null);

    } catch (err) {
      console.error(err);
      alert("Error saving booking. Please try again.");
    }
  };

  return (
    <div className="event-container">
      <h2>Event Details</h2>
      <div className="cards">
        {events.map(event => (
          <div key={event.id} className="card">
            <h3>{event.title}</h3>
            <p><b>Venue:</b> {event.venue}</p>
            <p><b>Date:</b> {event.date}</p>
            <p className="description">{event.description}</p>
            <button className="book-btn" onClick={() => setSelectedEvent(event)}>Book</button>
          </div>
        ))}
      </div>

      {selectedEvent && (
        <div className="booking-form-overlay">
          <div className="booking-form">
            <h3>Book: {selectedEvent.title}</h3>
            <form onSubmit={handleSubmit}>
              <label>Name:
                <input type="text" name="name" value={formData.name} onChange={handleChange} required />
              </label>
              <label>Email:
                <input type="email" name="email" value={formData.email} onChange={handleChange} required />
              </label>
              <label>Number of Guests:
                <input type="number" name="guests" value={formData.guests} onChange={handleChange} required min="1" />
              </label>
              <div className="form-actions">
                <button type="submit">Confirm Booking</button><br></br><br></br>
                <button type="button" onClick={() => setSelectedEvent(null)} className="cancel-btn">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default EventDetails;
