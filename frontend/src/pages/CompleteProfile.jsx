import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowRight, FiAlertCircle } from "react-icons/fi";
import AuthLayout from "../components/AuthLayout";
import FormInput from "../components/FormInput";
import api from "../services/api";
import { useAuth } from "../../../../../scholarconnect/scholarconnect/frontend/src/context/AuthContext";

const CATEGORY_OPTIONS = ["general", "obc", "sc", "st", "ews", "other"];
const GENDER_OPTIONS = ["male", "female", "other"];

const CompleteProfile = () => {
  const navigate = useNavigate();
  const { setUser } = useAuth();

  const [form, setForm] = useState({
    phone: "",
    dob: "",
    gender: "",
    cgpa: "",
    course: "",
    institution: "",
    state: "",
    annualIncome: "",
    category: "",
    disability: false,
    minorityStatus: false,
    firstGraduate: false,
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: "" }));
  };

  const validate = () => {
    const next = {};
    if (!form.course.trim()) next.course = "Course is required";
    if (!form.institution.trim()) next.institution = "Institution is required";
    if (!form.state.trim()) next.state = "State is required";
    if (!form.cgpa) next.cgpa = "CGPA is required";
    else if (Number(form.cgpa) < 0 || Number(form.cgpa) > 10) next.cgpa = "Enter a value between 0 and 10";
    if (!form.category) next.category = "Please select a category";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");
    if (!validate()) return;

    setLoading(true);
    try {
      const payload = {
        ...form,
        cgpa: form.cgpa ? Number(form.cgpa) : undefined,
        annualIncome: form.annualIncome ? Number(form.annualIncome) : undefined,
        profileCompletion: 100,
      };
      const res = await api.put("/users/profile", payload);
      if (res.data?.user) setUser?.(res.data.user);
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setServerError(
        err?.response?.data?.message || "Couldn't save your details. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSkip = () => navigate("/dashboard", { replace: true });

  return (
    <AuthLayout
      eyebrow="One last step"
      title="Tell us about yourself"
      subtitle="This helps our AI match you to scholarships you're actually eligible for."
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {serverError && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="flex items-start gap-2 rounded-xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 px-3.5 py-2.5 text-sm text-red-600 dark:text-red-400 overflow-hidden"
          >
            <FiAlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
            <span>{serverError}</span>
          </motion.div>
        )}

        <div className="grid grid-cols-2 gap-3">
          <FormInput
            id="course"
            name="course"
            label="Course"
            placeholder="B.Tech CSE"
            value={form.course}
            onChange={handleChange}
            error={errors.course}
          />
          <FormInput
            id="institution"
            name="institution"
            label="Institution"
            placeholder="Anna University"
            value={form.institution}
            onChange={handleChange}
            error={errors.institution}
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <FormInput
            id="state"
            name="state"
            label="State"
            placeholder="Tamil Nadu"
            value={form.state}
            onChange={handleChange}
            error={errors.state}
          />
          <FormInput
            id="cgpa"
            name="cgpa"
            type="number"
            label="CGPA (0-10)"
            placeholder="8.5"
            value={form.cgpa}
            onChange={handleChange}
            error={errors.cgpa}
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <FormInput
            id="annualIncome"
            name="annualIncome"
            type="number"
            label="Annual family income (₹)"
            placeholder="300000"
            value={form.annualIncome}
            onChange={handleChange}
          />
          <FormInput
            id="phone"
            name="phone"
            label="Phone number"
            placeholder="9876543210"
            value={form.phone}
            onChange={handleChange}
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="gender" className="block text-xs font-medium text-gray-600 dark:text-gray-300 mb-1.5">
              Gender
            </label>
            <select
              id="gender"
              name="gender"
              value={form.gender}
              onChange={handleChange}
              className="w-full rounded-xl border border-gray-200 dark:border-white/10 bg-white/70 dark:bg-white/5 backdrop-blur-sm outline-none text-sm text-gray-900 dark:text-white px-3.5 py-3 focus:border-primary focus:ring-2 focus:ring-primary/25"
            >
              <option value="">Select</option>
              {GENDER_OPTIONS.map((g) => (
                <option key={g} value={g}>
                  {g.charAt(0).toUpperCase() + g.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="category" className="block text-xs font-medium text-gray-600 dark:text-gray-300 mb-1.5">
              Category
            </label>
            <select
              id="category"
              name="category"
              value={form.category}
              onChange={handleChange}
              className={`w-full rounded-xl border bg-white/70 dark:bg-white/5 backdrop-blur-sm outline-none text-sm text-gray-900 dark:text-white px-3.5 py-3 focus:ring-2 ${
                errors.category
                  ? "border-red-400 focus:ring-red-400/40"
                  : "border-gray-200 dark:border-white/10 focus:border-primary focus:ring-primary/25"
              }`}
            >
              <option value="">Select</option>
              {CATEGORY_OPTIONS.map((c) => (
                <option key={c} value={c}>
                  {c.toUpperCase()}
                </option>
              ))}
            </select>
            {errors.category && <p className="mt-1.5 text-xs text-red-500">{errors.category}</p>}
          </div>
        </div>

        <div className="flex flex-col gap-2.5 pt-1">
          {[
            ["disability", "I have a disability"],
            ["minorityStatus", "I belong to a minority community"],
            ["firstGraduate", "I am the first graduate in my family"],
          ].map(([name, text]) => (
            <label key={name} htmlFor={name} className="flex items-center gap-2.5 cursor-pointer select-none">
              <input
                id={name}
                name={name}
                type="checkbox"
                checked={form[name]}
                onChange={handleChange}
                className="w-4 h-4 rounded border-gray-300 dark:border-white/20 text-primary focus:ring-primary/40"
              />
              <span className="text-xs text-gray-600 dark:text-gray-300">{text}</span>
            </label>
          ))}
        </div>

        <motion.button
          whileTap={{ scale: 0.98 }}
          type="submit"
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-accent-purple text-white font-semibold text-sm py-3 mt-2 shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:brightness-105 active:brightness-95 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {loading ? (
            <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
          ) : (
            <>
              Save and continue
              <FiArrowRight className="w-4 h-4" />
            </>
          )}
        </motion.button>

        <button
          type="button"
          onClick={handleSkip}
          className="w-full text-center text-xs font-medium text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
        >
          Skip for now
        </button>
      </form>
    </AuthLayout>
  );
};

export default CompleteProfile;
