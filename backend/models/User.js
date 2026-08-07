import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: {
      type: String,
      required: function () {
        return this.authProvider === "local";
      },
      minlength: 6,
      select: false,
    },
    googleId: { type: String, select: false },
    role: { type: String, enum: ["student", "admin"], default: "student" },
    isEmailVerified: { type: Boolean, default: false },
    authProvider: { type: String, enum: ["local", "google"], default: "local" },

    profile: {
      phone: String,
      dob: Date,
      gender: { type: String, enum: ["male", "female", "other"] },
      cgpa: Number,
      course: String,
      institution: String,
      state: String,
      annualIncome: Number,
      category: { type: String, enum: ["general", "obc", "sc", "st", "ews", "other"] },
      disability: { type: Boolean, default: false },
      minorityStatus: { type: Boolean, default: false },
      firstGraduate: { type: Boolean, default: false },
      skills: [String],
      profileCompletion: { type: Number, default: 0 },
    },

    savedScholarships: [{ type: mongoose.Schema.Types.ObjectId, ref: "Scholarship" }],
  },
  { timestamps: true }
);

userSchema.pre("save", async function (next) {
  if (!this.isModified("password") || !this.password) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

userSchema.methods.matchPassword = async function (enteredPassword) {
  if (!this.password) return false;
  return bcrypt.compare(enteredPassword, this.password);
};

export default mongoose.model("User", userSchema);
