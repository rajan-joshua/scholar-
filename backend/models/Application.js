import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema(
  {
    student: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    scholarship: { type: mongoose.Schema.Types.ObjectId, ref: "Scholarship", required: true },
    status: {
      type: String,
      enum: ["saved", "draft", "submitted", "under_review", "approved", "rejected"],
      default: "saved",
    },
    matchScore: Number,
    successProbability: Number,
    submittedAt: Date,
    documents: [{ type: mongoose.Schema.Types.ObjectId, ref: "Document" }],
    notes: String,
  },
  { timestamps: true }
);

applicationSchema.index({ student: 1, scholarship: 1 }, { unique: true });

export default mongoose.model("Application", applicationSchema);
