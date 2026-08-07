import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiAward, FiTrendingUp, FiUsers } from "react-icons/fi";
import { useTheme } from "../context/ThemeContext";
import { FiSun, FiMoon } from "react-icons/fi";

const stats = [
  { icon: FiAward, value: "12,400+", label: "Scholarships tracked" },
  { icon: FiUsers, value: "38,000+", label: "Students matched" },
  { icon: FiTrendingUp, value: "92%", label: "Avg. match accuracy" },
];

const AuthLayout = ({ eyebrow, title, subtitle, children }) => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen w-full flex bg-white dark:bg-[#0b0b12] transition-colors duration-300">
      {/* Left branding panel */}
      <div className="hidden lg:flex lg:w-[46%] relative overflow-hidden bg-gradient-to-br from-primary via-primary-dark to-accent-purple">
        {/* Floating gradient blobs */}
        <motion.div
          className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-accent-purple/40 blur-3xl"
          animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-[-6rem] right-[-4rem] w-[28rem] h-[28rem] rounded-full bg-accent-green/30 blur-3xl"
          animate={{ x: [0, -30, 0], y: [0, -40, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-1/3 left-1/2 w-64 h-64 rounded-full bg-white/10 blur-3xl"
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="relative z-10 flex flex-col justify-between p-12 text-white w-full">
          <Link to="/" className="flex items-center gap-2 w-fit">
            <div className="w-9 h-9 rounded-xl bg-white/15 backdrop-blur-md flex items-center justify-center font-bold border border-white/20">
              S
            </div>
            <span className="font-semibold text-lg tracking-tight">ScholarConnect</span>
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="max-w-md"
          >
            <h2 className="text-3xl xl:text-4xl font-bold leading-tight tracking-tight">
              Every scholarship you qualify for, found for you.
            </h2>
            <p className="mt-4 text-white/80 text-base leading-relaxed">
              ScholarConnect's AI reads your profile once and matches it against thousands
              of government, private, and institutional scholarships — ranked by how likely
              you are to win.
            </p>

            <div className="mt-10 grid grid-cols-3 gap-4">
              {stats.map(({ icon: Icon, value, label }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                  className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 px-3 py-4"
                >
                  <Icon className="w-4 h-4 text-white/80 mb-2" />
                  <div className="text-lg font-bold leading-none">{value}</div>
                  <div className="text-[11px] text-white/70 mt-1 leading-tight">{label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <p className="text-xs text-white/60">
            © {new Date().getFullYear()} ScholarConnect. Built for students, by students.
          </p>
        </div>
      </div>

      {/* Right form panel */}
      <div className="flex-1 flex flex-col relative">
        <div className="flex items-center justify-between px-6 py-6 lg:px-14">
          <Link to="/" className="lg:hidden flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent-purple flex items-center justify-center text-white text-sm font-bold">
              S
            </div>
            <span className="font-semibold text-gray-900 dark:text-white">ScholarConnect</span>
          </Link>
          <div className="hidden lg:block" />
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="w-9 h-9 rounded-full border border-gray-200 dark:border-white/10 flex items-center justify-center text-gray-500 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"
          >
            {theme === "light" ? <FiMoon className="w-4 h-4" /> : <FiSun className="w-4 h-4" />}
          </button>
        </div>

        <div className="flex-1 flex items-center justify-center px-6 pb-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-sm"
          >
            {eyebrow && (
              <span className="inline-block text-xs font-semibold tracking-wide text-primary bg-primary/10 dark:bg-primary/15 px-3 py-1 rounded-full mb-5">
                {eyebrow}
              </span>
            )}
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">{subtitle}</p>
            )}

            <div className="mt-8">{children}</div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
