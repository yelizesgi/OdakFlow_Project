// src/routes/contact.routes.js
import express from "express";

const router = express.Router();

router.post("/", (req, res) => {
  res.json({ message: "Contact endpoint works" });
});

export default router;
