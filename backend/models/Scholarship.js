import mongoose from "mongoose";

const scholarshipSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    provider: { type: String, required: true },
    type: { type: String, enum: ["government", "private", "ngo", "college"], required: true },
    description: String,
    amount: Number,
    deadline: Date,
    eligibility: {
      minCgpa: Number,
      maxIncome: Number,
      categories: [String],
      states: [String],
      courses: [String],
      genders: [String],
    },
    requiredDocuments: [String],
    officialWebsite: String,
    logoUrl: String,
    faqs: [{ question: String, answer: String }],
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model("Scholarship", scholarshipSchema);
