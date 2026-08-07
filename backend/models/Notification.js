import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true },
    message: String,
    type: {
      type: String,
      enum: ["deadline", "recommendation", "status_update", "system"],
      default: "system",
    },
    isRead: { type: Boolean, default: false },
    link: String,
  },
  { timestamps: true }
);

export default mongoose.model("Notification", notificationSchema);
