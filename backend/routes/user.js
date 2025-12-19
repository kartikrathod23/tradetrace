import express from "express";
import User from "../models/User.js"; // Your user schema

const router = express.Router();

router.get("/me", async (req, res) => {
  const userId = req.query.userId;
  if (!userId) return res.status(400).json({ error: "Missing user ID" });

  try {
    const user = await User.findById(userId).select("fullName email");
    if (!user) return res.status(404).json({ error: "User not found" });

    res.json(user);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch user" });
  }
});

export default router;
