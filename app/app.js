const express = require("express");
const healthRoute = require("./routes/health");

const app = express();

app.use(express.json());
app.use("/health", healthRoute);

app.get("/", (req, res) => {
  res.json({
    message: "DevSecOps Secure CI/CD Pipeline API Running"
  });
});

module.exports = app;