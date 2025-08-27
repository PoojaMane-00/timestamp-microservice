const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

// Root route
app.get("/", (req, res) => {
  res.send("Timestamp Microservice is running");
});

// API route
app.get("/api/:date?", (req, res) => {
  let dateString = req.params.date;

  // If no date string provided, return current time
  if (!dateString) {
    const now = new Date();
    return res.json({
      unix: now.getTime(),
      utc: now.toUTCString(),
    });
  }

  // Check if it's a UNIX timestamp (number)
  let date;
  if (!isNaN(dateString) && /^\d+$/.test(dateString)) {
    // Treat as unix timestamp
    date = new Date(parseInt(dateString));
  } else {
    // Treat as date string
    date = new Date(dateString);
  }

  if (date.toString() === "Invalid Date") {
    return res.json({ error: "Invalid Date" });
  }

  res.json({
    unix: date.getTime(),
    utc: date.toUTCString(),
  });
});

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});
