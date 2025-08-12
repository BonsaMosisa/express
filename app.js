const express = require("express");
const path = require("path");
const app = express();
const routes = express.Router();

app.use(express.static(path.join(__dirname, "public")));

//!HOME ROUTE
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "index.html"));
});

//! contact
app.get("/contact", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "contact.html"));
});

//! about
app.get("/about", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "about.html"));
});
const PORT = 3000;
app.listen(PORT, () => {
  console.log("server is up and running");
});
