"use client";

import { useState } from "react";

export default function Planner() {
  const [destination, setDestination] = useState("");
  const [days, setDays] = useState("");
  const [budget, setBudget] = useState("");

  function saveTrip() {
  if (!destination || !days || !budget) {
    alert("Please fill all fields");
    return;
  }

  const newTrip = {
    name: destination,
    duration: days + " Days",
    budget: "₹" + budget
  };

  let existingTrips = JSON.parse(localStorage.getItem("trips")) || [];

  existingTrips.push(newTrip);

  localStorage.setItem("trips", JSON.stringify(existingTrips));

  alert("Trip saved!");

  setDestination("");
  setDays("");
  setBudget("");
}

  const box = {
    border: "2px solid black",
    padding: "10px",
    margin: "8px 0",
    width: "100%",
    display: "block"
  };

  return (
    <div style={{ width: "300px", margin: "50px auto", textAlign: "center" }}>
      <h2>Travel Planner</h2>

      <input
        placeholder="Destination"
        value={destination}
        onChange={(e) => setDestination(e.target.value)}
        style={box}
      />

      <input
        placeholder="Days"
        value={days}
        onChange={(e) => setDays(e.target.value)}
        style={box}
      />

      <input
        placeholder="Budget"
        value={budget}
        onChange={(e) => setBudget(e.target.value)}
        style={box}
      />

      <button
        onClick={saveTrip}
        style={{
          width: "100%",
          padding: "10px",
          background: "black",
          color: "white",
          border: "none",
          cursor: "pointer"
        }}
      >
        Generate Trip Plan
      </button>
    </div>
  );
}