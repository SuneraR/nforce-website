const express = require("express");
const router = express.Router();
const User = require("../models/user");
const Product = require("../models/product");
const News = require("../models/news");

// Create User
router.post("/users", async (req, res) => {
  // Implementation to create a new user
});

// Get All Users
router.get("/users", async (req, res) => {
  try {
    const product = await Product.find();
    res.status(200).send(product);
  } catch (err) {
    res.send(err);
  }
});


router.get("/news", async (req, res) => {
  try {
    const news = await News.find();
    res.status(200).send(news);
  } catch (err) {
    res.send(err);
  }
});

// Update User
router.put("/users/:id", async (req, res) => {
  // Implementation to update a user by ID
});

// Delete User
router.delete("/users/:id", async (req, res) => {
  // Implementation to delete a user by ID
});

module.exports = router;
