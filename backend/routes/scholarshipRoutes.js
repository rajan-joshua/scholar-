import express from "express";
import Scholarship from "../models/Scholarship.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// @desc Get all scholarships (with basic filters)
router.get("/", async (req, res, next) => {
  try {
    const { type, state, category } = req.query;
    const filter = { isActive: true };
    if (type) filter.type = type;
    if (state) filter["eligibility.states"] = state;
    if (category) filter["eligibility.categories"] = category;

    const scholarships = await Scholarship.find(filter).sort({ deadline: 1 });
    res.json({ success: true, count: scholarships.length, scholarships });
  } catch (error) {
    next(error);
  }
});

// @desc Get single scholarship
router.get("/:id", async (req, res, next) => {
  try {
    const scholarship = await Scholarship.findById(req.params.id);
    if (!scholarship) {
      return res.status(404).json({ success: false, message: "Scholarship not found" });
    }
    res.json({ success: true, scholarship });
  } catch (error) {
    next(error);
  }
});

// @desc Create scholarship (admin only)
router.post("/", protect, adminOnly, async (req, res, next) => {
  try {
    const scholarship = await Scholarship.create(req.body);
    res.status(201).json({ success: true, scholarship });
  } catch (error) {
    next(error);
  }
});

export default router;
