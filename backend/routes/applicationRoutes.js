import express from "express";
import Application from "../models/Application.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// @desc Get logged-in student's applications
router.get("/", protect, async (req, res, next) => {
  try {
    const applications = await Application.find({ student: req.user._id }).populate("scholarship");
    res.json({ success: true, count: applications.length, applications });
  } catch (error) {
    next(error);
  }
});

// @desc Create / save an application
router.post("/", protect, async (req, res, next) => {
  try {
    const application = await Application.create({ ...req.body, student: req.user._id });
    res.status(201).json({ success: true, application });
  } catch (error) {
    next(error);
  }
});

// @desc Update application status
router.put("/:id", protect, async (req, res, next) => {
  try {
    const application = await Application.findOneAndUpdate(
      { _id: req.params.id, student: req.user._id },
      req.body,
      { new: true }
    );
    res.json({ success: true, application });
  } catch (error) {
    next(error);
  }
});

export default router;
