const express = require("express");

const app = express();

const PORT = 3000;

app.get("/", (req, res) => {
  res.send("SRE Demo Application Running");
});

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "UP",
    message: "Application healthy"
  });
});

app.get("/slow", async (req, res) => {
  await new Promise(resolve => setTimeout(resolve, 7000));

  res.send("Slow endpoint response after 7 seconds");
});

app.get("/error", (req, res) => {
  res.status(500).json({
    error: "Internal Server Error Simulation"
  });
});

app.get("/cpu", (req, res) => {
  let total = 0;

  for (let i = 0; i < 1000000000; i++) {
    total += i;
  }

  res.send(`CPU intensive task completed: ${total}`);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
