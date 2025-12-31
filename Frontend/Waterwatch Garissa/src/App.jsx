import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [waterPoints, setWaterPoints] = useState([]);
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [status, setStatus] = useState("High");

  // Fetch water points from backend
  useEffect(() => {
    fetch("http://localhost:5000/api/waterpoints")
      .then((res) => res.json())
      .then((data) => setWaterPoints(data));
  }, []);

  // Add new water point
  const addWaterPoint = (e) => {
    e.preventDefault();
    const properStatus =
      status.charAt(0).toUpperCase() + status.slice(1).toLowerCase();
    const newPoint = { name, location, status: properStatus };

    fetch("http://localhost:5000/api/waterpoints", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newPoint),
    })
      .then((res) => res.json())
      .then((data) => {
        setWaterPoints([...waterPoints, data]);
        setName("");
        setLocation("");
        setStatus("High");
      });
  };

  // Update water status
  const updateStatus = (id, newStatus) => {
    const properStatus =
      newStatus.charAt(0).toUpperCase() + newStatus.slice(1).toLowerCase();

    fetch(`http://localhost:5000/api/waterpoints/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: properStatus }),
    })
      .then((res) => res.json())
      .then((updated) => {
        setWaterPoints(waterPoints.map((wp) => (wp.id === id ? updated : wp)));
      });
  };

  // Delete water point
  const deletePoint = (id) => {
    fetch(`http://localhost:5000/api/waterpoints/${id}`, {
      method: "DELETE",
    }).then(() => {
      setWaterPoints(waterPoints.filter((wp) => wp.id !== id));
    });
  };

  return (
    <div className="container">
      <h1>💧 WaterWatch Garissa</h1>
      <p className="subtitle">
        Community-based water monitoring for climate resilience
      </p>

      {/* Add Water Point Form */}
      <form className="form" onSubmit={addWaterPoint}>
        <h2>Add Water Point</h2>

        <input
          type="text"
          placeholder="Water Point Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          required
        />

        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>

        <button type="submit">Add Water Point</button>
      </form>

      {/* Dashboard */}
      {waterPoints.map((point) => (
        <div className="card" key={point.id}>
          <h2>{point.name}</h2>
          <p>Location: {point.location}</p>
          <span className={`status ${point.status.toLowerCase()}`}>
            {point.status}
          </span>
          <div className="actions">
            <select
              value={point.status}
              onChange={(e) => updateStatus(point.id, e.target.value)}
            >
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>
            <button className="delete" onClick={() => deletePoint(point.id)}>
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default App;
