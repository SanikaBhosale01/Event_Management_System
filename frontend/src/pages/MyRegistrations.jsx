// src/components/MyRegistrations.jsx
import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import "./MyRegistrations.css";

function MyRegistrations() {
  const { user } = useContext(AuthContext);
  const [registrations, setRegistrations] = useState([]);

  useEffect(() => {
    if (user) {
      axios
        .get(`http://localhost:8080/api/registrations/${user.id}`)
        .then((res) => setRegistrations(res.data))
        .catch((err) => console.error(err));
    }
  }, [user]);

  const handleCancel = (id) => {
    axios
      .delete(`http://localhost:8080/api/registrations/${id}`)
      .then(() => {
        setRegistrations((prev) => prev.filter((r) => r.id !== id));
      })
      .catch((err) => console.error(err));
  };

  return (
    <div className="registrations-container">
      <h2>My Registrations</h2>
      {registrations.length === 0 ? (
        <p>No registrations found.</p>
      ) : (
        <table className="registrations-table">
          <thead>
            <tr>
              <th>Event ID</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {registrations.map((r) => (
              <tr key={r.id}>
                <td>{r.eventId}</td>
                <td>{r.status}</td>
                <td>
                  <button
                    className="cancel-btn"
                    onClick={() => handleCancel(r.id)}
                  >
                    Cancel
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default MyRegistrations;
