import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './UpcomingEvents.css';

function UpcomingEvents() {
  const [upcomingEvents, setUpcomingEvents] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:8080/api/events/upcoming')
      .then(res => setUpcomingEvents(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="upcoming-container">
      <h2>Upcoming Events</h2>
      <div className="cards">
        {upcomingEvents.map(event => (
          <div key={event.id} className="card">
            {/* <img src={event.image} alt={event.title} /> */}
            <h3>{event.title}</h3>
            <p><b>Location:</b> {event.venue}</p>
            <p><b>Date:</b> {event.date}</p>
            <p>{event.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default UpcomingEvents;
