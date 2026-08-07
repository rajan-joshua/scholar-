import express from "express";
import Document from "../models/Document.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// @desc Get logged-in student's documents
router.get("/", protect, async (req, res, next) => {
  try {
    const documents = await Document.find({ student: req.user._id });
    res.json({ success: true, count: documents.length, documents });
  } catch (error) {
    next(error);
  }
});

// @desc Register uploaded document metadata (actual upload handled by multer/cloudinary later)
router.post("/", protect, async (req, res, next) => {
  try {
    const document = await Document.create({ ...req.body, student: req.user._id });
    res.status(201).json({ success: true, document });
  } catch (error) {
    next(error);
  }
});

export default router;
