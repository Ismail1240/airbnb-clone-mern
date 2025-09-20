const express = require("express");
const router = express.Router();

// Index -users
router.get("/users", (req, res) => {
  res.send("GET for users");
});

// Show users
router.get("/users/:id", (req, res) => {
  res.send("GET for users id");
});

// Post-users
router.post("/users", (req, res) => {
  res.send("POST for users");
});

// Delete- users
router.delete("/users/:id", (req, res) => {
  res.send("DELETE for users id");
});

module.exports = router;
