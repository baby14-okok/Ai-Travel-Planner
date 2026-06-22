"use client";

import { useEffect, useState } from "react";

export default function Dashboard() {
  const [trips, setTrips] = useState([]);

  // Load trips from localStorage
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("trips")) || [];
    setTrips(data);
  }, []);

  // Delete trip
  function deleteTrip(index) {
    const updated = trips.filter((_, i) => i !== index);
    setTrips(updated);
    localStorage.setItem("trips", JSON.stringify(updated));
  }
  

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ marginBottom: "20px" }}>My Trips</h2>

      {trips.length === 0 ? (
        <p>No trips found</p>
      ) : (
        trips.map((trip, index) => (
          <div
            key={index}
            style={{
              border: "1px solid #ddd",
              padding: "15px",
              marginBottom: "10px",
              borderRadius: "8px",
              boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
            }}
          >
            <h3>{trip.name}</h3>
            <p>{trip.duration}</p>
            <p>{trip.budget}</p>

            <button
              onClick={() => deleteTrip(index)}
              style={{
                marginTop: "10px",
                background: "red",
                color: "white",
                border: "none",
                padding: "6px 12px",
                cursor: "pointer",
                borderRadius: "5px"
              }}
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}