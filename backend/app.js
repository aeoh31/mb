const express = require("express");
const logger = require("morgan");

const app = express();

if (process.env.NODE_ENV !== "development") {
  app.use(logger("dev"));
}
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.get("/health", (_req, res) => {
  res.json({ status: "ok", uptime: Math.floor(process.uptime()) });
});

app.get("/", (_req, res) => {
  res.json({ service: "market-data-service", version: "1.0.0" });
});

module.exports = app;
