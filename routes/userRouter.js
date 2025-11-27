const express = require("express");
const router = express.Router();
const User = require("../models/userModel");

router.post("/create-user", async (req, res) => {
  try {
    const { name, email, firebaseUID } = req.body;

    if (!name || !email || !firebaseUID) {
      return res.status(400).json({ error: "Missing fields" });
    }

    // Already exists?
    let user = await User.findOne({ firebaseUID });

    if (!user) {
      user = await User.create({ name, email, firebaseUID });
    }

    return res.status(200).json({ message: "User stored", data: user });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

module.exports = router;
