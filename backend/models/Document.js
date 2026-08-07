import mongoose from "mongoose";

const documentSchema = new mongoose.Schema(
  {
    student: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    type: {
      type: String,
      enum: ["marksheet", "aadhaar", "income_certificate", "community_certificate", "bank_passbook", "resume", "other"],
      required: true,
    },
    fileUrl: { type: String, required: true },
    cloudinaryId: String,
    ocrData: mongoose.Schema.Types.Mixed,
    verificationStatus: {
      type: String,
      enum: ["pending", "valid", "needs_correction", "invalid"],
      default: "pending",
    },
    verificationNotes: String,
  },
  { timestamps: true }
);

export default mongoose.model("Document", documentSchema);
