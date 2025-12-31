const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const app = express();
const port = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Temporary in-memory storage (replace with DB later)
let waterPoints = [
  {
    id: 1,
    name: "Bulla Iftin Borehole",
    location: "Garissa Township",
    status: "Low",
  },
  {
    id: 2,
    name: "Balambala Water Point",
    location: "Balambala",
    status: "Medium",
  },
];

// Routes
app.get("/api/waterpoints", (req, res) => {
  res.json(waterPoints);
});

app.post("/api/waterpoints", (req, res) => {
  const newPoint = { id: Date.now(), ...req.body };
  waterPoints.push(newPoint);
  res.status(201).json(newPoint);
});

app.put("/api/waterpoints/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = waterPoints.findIndex((p) => p.id === id);
  if (index !== -1) {
    waterPoints[index] = { ...waterPoints[index], ...req.body };
    res.json(waterPoints[index]);
  } else {
    res.status(404).json({ message: "Water point not found" });
  }
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
// DELETE a water point
app.delete("/api/waterpoints/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = waterPoints.findIndex((p) => p.id === id);
  if (index !== -1) {
    const removed = waterPoints.splice(index, 1);
    res.json({ message: "Deleted successfully", removed });
  } else {
    res.status(404).json({ message: "Water point not found" });
  }
});
// UPDATE water status
app.patch("/api/waterpoints/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { status } = req.body;
  const point = waterPoints.find((p) => p.id === id);
  if (point) {
    point.status = status;
    res.json(point);
  } else {
    res.status(404).json({ message: "Water point not found" });
  }
});
