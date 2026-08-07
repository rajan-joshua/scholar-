import { useState, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiUser, FiMail, FiLock, FiArrowRight, FiAlertCircle, FiCheck } from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";
import AuthLayout from "../components/AuthLayout";
import FormInput from "../components/FormInput";
import { useAuth } from "../context/AuthContext";

const getStrength = (password) => {
  let score = 0;
  if (password.length >= 6) score++;
  if (password.length >= 10) score++;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score++;
  if (/\d/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  return score; // 0-5
};

const strengthMeta = [
  { label: "Too weak", color: "bg-red-400" },
  { label: "Weak", color: "bg-red-400" },
  { label: "Fair", color: "bg-yellow-400" },
  { label: "Good", color: "bg-yellow-400" },
  { label: "Strong", color: "bg-green-500" },
  { label: "Very strong", color: "bg-green-500" },
];

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  const strength = useMemo(() => getStrength(form.password), [form.password]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: "" }));
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Full name is required";
    if (!form.email.trim()) next.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = "Enter a valid email";
    if (!form.password) next.password = "Password is required";
    else if (form.password.length < 6) next.password = "Use at least 6 characters";
    if (form.confirmPassword !== form.password) next.confirmPassword = "Passwords don't match";
    if (!agreed) next.agreed = "Please accept the Terms to continue";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");
    if (!validate()) return;

    setLoading(true);
    try {
      await register(form.name.trim(), form.email.trim(), form.password);
      navigate("/complete-profile", { replace: true });
    } catch (err) {
      setServerError(
        err?.response?.data?.message || "Couldn't create your account. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignup = () => {
    window.location.href = `${import.meta.env.VITE_API_URL || "http://localhost:5000/api"}/auth/google`;
  };

  return (
    <AuthLayout
      eyebrow="Get started — it's free"
      title="Create your ScholarConnect account"
      subtitle="Build your profile once and let AI match you to scholarships."
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <AnimatePresence>
          {serverError && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="flex items-start gap-2 rounded-xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 px-3.5 py-2.5 text-sm text-red-600 dark:text-red-400 overflow-hidden"
            >
              <FiAlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
              <span>{serverError}</span>
            </motion.div>
          )}
        </AnimatePresence>

        <FormInput
          id="name"
          name="name"
          label="Full name"
          placeholder="Priya Sharma"
          icon={FiUser}
          value={form.name}
          onChange={handleChange}
          error={errors.name}
          autoComplete="name"
        />

        <FormInput
          id="email"
          name="email"
          type="email"
          label="Email address"
          placeholder="you@example.com"
          icon={FiMail}
          value={form.email}
          onChange={handleChange}
          error={errors.email}
          autoComplete="email"
        />

        <div>
          <FormInput
            id="password"
            name="password"
            label="Password"
            placeholder="At least 6 characters"
            icon={FiLock}
            showToggle
            value={form.password}
            onChange={handleChange}
            error={errors.password}
            autoComplete="new-password"
          />

          {form.password && (
            <div className="mt-2">
              <div className="flex gap-1">
                {[0, 1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className={`h-1 flex-1 rounded-full transition-colors duration-300 ${
                      i < strength ? strengthMeta[strength].color : "bg-gray-200 dark:bg-white/10"
                    }`}
                  />
                ))}
              </div>
              <p className="text-[11px] text-gray-400 dark:text-gray-500 mt-1">
                {strengthMeta[strength].label}
              </p>
            </div>
          )}
        </div>

        <FormInput
          id="confirmPassword"
          name="confirmPassword"
          label="Confirm password"
          placeholder="Re-enter your password"
          icon={FiLock}
          showToggle
          value={form.confirmPassword}
          onChange={handleChange}
          error={errors.confirmPassword}
          autoComplete="new-password"
        />

        <div>
          <label
            htmlFor="agreed"
            className="flex items-start gap-2.5 cursor-pointer select-none"
          >
            <input
              id="agreed"
              type="checkbox"
              checked={agreed}
              onChange={() => {
                setAgreed((a) => !a);
                if (errors.agreed) setErrors((er) => ({ ...er, agreed: "" }));
              }}
              className="sr-only"
            />
            <span
              aria-hidden="true"
              className={`mt-0.5 w-4.5 h-4.5 min-w-[1.125rem] min-h-[1.125rem] shrink-0 rounded-md border flex items-center justify-center transition-colors ${
                agreed
                  ? "bg-primary border-primary"
                  : "border-gray-300 dark:border-white/20 bg-white dark:bg-white/5"
              }`}
            >
              {agreed && <FiCheck className="w-3 h-3 text-white" />}
            </span>
            <span className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
              I agree to ScholarConnect's{" "}
              <Link to="/terms" className="text-primary hover:text-primary-dark font-medium">
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link to="/privacy" className="text-primary hover:text-primary-dark font-medium">
                Privacy Policy
              </Link>
              .
            </span>
          </label>
          {errors.agreed && <p className="mt-1.5 text-xs text-red-500">{errors.agreed}</p>}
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
              Create account
              <FiArrowRight className="w-4 h-4" />
            </>
          )}
        </motion.button>
      </form>

      <div className="flex items-center gap-3 my-6">
        <div className="h-px flex-1 bg-gray-200 dark:bg-white/10" />
        <span className="text-xs text-gray-400 dark:text-gray-500">or continue with</span>
        <div className="h-px flex-1 bg-gray-200 dark:bg-white/10" />
      </div>

      <button
        type="button"
        onClick={handleGoogleSignup}
        className="w-full flex items-center justify-center gap-2.5 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 py-3 text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-white/10 transition-colors"
      >
        <FcGoogle className="w-4.5 h-4.5" />
        Sign up with Google
      </button>

      <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-8">
        Already have an account?{" "}
        <Link to="/login" className="font-semibold text-primary hover:text-primary-dark transition-colors">
          Sign in
        </Link>
      </p>
    </AuthLayout>
  );
};

export default Register;
