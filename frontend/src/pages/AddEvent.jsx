import React, { useState } from "react";
import axios from "axios";
import "./AddEvent.css";

function AddEvent() {
  const [formData, setFormData] = useState({
    title: "",
    venue: "",
    date: "",
    description: "",
    image: null
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({
      ...formData,
      [name]: files ? files[0] : value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      
      const data = new FormData();
      data.append("title", formData.title);
      data.append("venue", formData.venue);
      data.append("date", formData.date);
      data.append("description", formData.description);
      if (formData.image) {
        data.append("image", formData.image);
      }

      // Send POST request to backend
      const response = await axios.post("http://localhost:8080/api/events", data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      console.log("Event Submitted:", response.data);
      alert("✅ Event added successfully!");

      // Reset form
      setFormData({
        title: "",
        venue: "",
        date: "",
        description: "",
        image: null
      });
    } catch (error) {
      console.error("Error submitting event:", error);
      alert("❌ Failed to add event. Please check the console.");
    }
  };

  return (
    <div className="add-event-container">
      <h2>Add Event</h2>
      <form className="event-form" onSubmit={handleSubmit}>
        <label>Event Title</label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
          placeholder="Enter event title"
        />

        <label>Venue</label>
        <input
          type="text"
          name="venue"
          value={formData.venue}
          onChange={handleChange}
          required
          placeholder="Enter venue name"
        />

        <label>Date</label>
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
        />

        <label>Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows="4"
          placeholder="Enter short description"
          required
        ></textarea>

        <label>Upload Image</label>
        <input
          type="file"
          name="image"
          accept="image/*"
          onChange={handleChange}
        />

        <button type="submit" className="submit-btn">
          Add Event
        </button>
      </form>
    </div>
  );
}

export default AddEvent;
