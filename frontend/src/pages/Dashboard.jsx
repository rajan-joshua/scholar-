import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ResponsiveContainer,
  RadialBarChart,
  RadialBar,
  PolarAngleAxis,
  AreaChart,
  Area,
  XAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import {
  FiAward,
  FiBookmark,
  FiBell,
  FiSun,
  FiMoon,
  FiMenu,
  FiCheckCircle,
  FiChevronRight,
  FiCalendar,
} from "react-icons/fi";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";
import useCountUp from "../hooks/useCountUp";
import Sidebar from "../components/Sidebar";

// ---- Static dummy data (wire up to real API data later) ----

const profileCompletion = 65;

const eligibleScholarships = [
  { name: "National Merit Scholarship", provider: "Govt. of India", amount: "₹75,000", deadline: "12 days left", match: 94 },
  { name: "AICTE Pragati Scholarship", provider: "AICTE", amount: "₹50,000", deadline: "8 days left", match: 88 },
  { name: "Tata Trusts Scholarship", provider: "Tata Trusts", amount: "₹1,20,000", deadline: "21 days left", match: 81 },
  { name: "Reliance Foundation UG", provider: "Reliance Foundation", amount: "₹2,00,000", deadline: "30 days left", match: 76 },
];

const savedScholarships = [
  { name: "Reliance Foundation UG Scholarship", amount: "₹2,00,000" },
  { name: "State Merit-cum-Means Scholarship", amount: "₹40,000" },
];

const applicationStatus = [
  { name: "AICTE Pragati Scholarship", stage: "Under Review", color: "bg-yellow-400" },
  { name: "State Merit Scholarship", stage: "Submitted", color: "bg-blue-400" },
  { name: "Tata Trusts Scholarship", stage: "Approved", color: "bg-green-500" },
];

const deadlines = [
  { name: "AICTE Pragati Scholarship", date: "Aug 15", urgent: true },
  { name: "National Merit Scholarship", date: "Aug 19", urgent: true },
  { name: "Reliance Foundation UG", date: "Sep 02", urgent: false },
];

const notifications = [
  { text: "Your AICTE application moved to Under Review", time: "2h ago" },
  { text: "New scholarship match: Tata Trusts (81%)", time: "1d ago" },
  { text: "Document verification completed for Income Certificate", time: "2d ago" },
];

const aiRecommendations = [
  { name: "L'Oréal India For Young Women in Science", reason: "Matches your CGPA & course" },
  { name: "Google India STEM Scholarship", reason: "Students similar to you applied" },
  { name: "Sitaram Jindal Foundation Scholarship", reason: "High success rate for your state" },
];

// Matches-over-time trend for the area chart
const matchTrend = [
  { month: "Mar", matches: 3 },
  { month: "Apr", matches: 5 },
  { month: "May", matches: 6 },
  { month: "Jun", matches: 8 },
  { month: "Jul", matches: 10 },
  { month: "Aug", matches: 12 },
];

const statCards = [
  { icon: FiAward, label: "Eligible matches", value: 12, accent: "bg-primary", trend: "+3 this week" },
  { icon: FiBookmark, label: "Saved", value: savedScholarships.length, accent: "bg-accent-purple", trend: "2 pending review" },
  { icon: FiCheckCircle, label: "Applications", value: applicationStatus.length, accent: "bg-accent-green", trend: "1 approved" },
  { icon: FiCalendar, label: "Upcoming deadlines", value: deadlines.length, accent: "bg-amber-400", trend: "Next: Aug 15" },
];

const cardBase =
  "rounded-xl border border-gray-200/80 dark:border-white/[0.08] bg-white dark:bg-white/[0.03]";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] },
});

const SectionHeader = ({ title, action }) => (
  <div className="flex items-center justify-between mb-4">
    <h2 className="text-sm font-semibold text-gray-900 dark:text-white">{title}</h2>
    {action && (
      <button className="text-xs font-medium text-primary hover:text-primary-dark flex items-center gap-1 transition-colors">
        {action} <FiChevronRight className="w-3.5 h-3.5" />
      </button>
    )}
  </div>
);

const StatCard = ({ icon: Icon, label, value, accent, trend, delay }) => {
  const display = useCountUp(value, 900);
  return (
    <motion.div
      {...fadeUp(delay)}
      whileHover={{ y: -2 }}
      className={`${cardBase} relative p-5 overflow-hidden transition-transform`}
    >
      <span className={`absolute top-0 left-0 right-0 h-[2.5px] ${accent}`} />
      <div className="flex items-center justify-between">
        <Icon className="w-4 h-4 text-gray-400 dark:text-gray-500" strokeWidth={1.75} />
        <span className="text-[10px] font-medium text-gray-400 dark:text-gray-500">{trend}</span>
      </div>
      <div className="text-[26px] leading-none font-semibold text-gray-900 dark:text-white mt-4 tabular-nums tracking-tight">
        {display}
      </div>
      <div className="text-xs text-gray-500 dark:text-gray-400 mt-1.5">{label}</div>
    </motion.div>
  );
};

const MatchRing = ({ value = profileCompletion }) => {
  const display = useCountUp(value, 1000);
  const data = [{ value: display, fill: "url(#ringGradient)" }];
  return (
    <div className="relative w-28 h-28 shrink-0">
      <ResponsiveContainer width="100%" height="100%">
        <RadialBarChart
          innerRadius="78%"
          outerRadius="100%"
          data={data}
          startAngle={90}
          endAngle={-270}
        >
          <defs>
            <linearGradient id="ringGradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
          </defs>
          <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
          <RadialBar
            background={{ fill: "rgba(148,163,184,0.18)" }}
            dataKey="value"
            cornerRadius={12}
            angleAxisId={0}
          />
        </RadialBarChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-lg font-bold text-gray-900 dark:text-white tabular-nums">{display}%</span>
      </div>
    </div>
  );
};

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-xs px-2.5 py-1.5 shadow-lg">
      <span className="font-semibold">{payload[0].value}</span> matches · {label}
    </div>
  );
};

const Dashboard = () => {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const firstName = user?.name?.split(" ")[0] || "Student";

  return (
    <div className="min-h-screen flex bg-gray-50 dark:bg-[#0b0b12] transition-colors duration-300">
      <Sidebar mobileOpen={mobileNavOpen} onClose={() => setMobileNavOpen(false)} />

      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top bar */}
        <header className="sticky top-0 z-20 flex items-center justify-between gap-3 px-4 sm:px-6 lg:px-8 py-4 border-b border-gray-200 dark:border-white/10 bg-white/80 dark:bg-[#0b0b12]/80 backdrop-blur-md">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setMobileNavOpen(true)}
              aria-label="Open menu"
              className="lg:hidden w-9 h-9 rounded-full border border-gray-200 dark:border-white/10 flex items-center justify-center text-gray-500 dark:text-gray-300 shrink-0"
            >
              <FiMenu className="w-4 h-4" />
            </button>
            <div className="min-w-0">
              <h1 className="text-sm sm:text-base font-semibold text-gray-900 dark:text-white truncate">
                Good to see you, {firstName}
              </h1>
              <p className="hidden sm:block text-xs text-gray-400 dark:text-gray-500">
                Here's what's happening with your scholarships
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="w-9 h-9 rounded-full border border-gray-200 dark:border-white/10 flex items-center justify-center text-gray-500 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"
            >
              {theme === "light" ? <FiMoon className="w-4 h-4" /> : <FiSun className="w-4 h-4" />}
            </button>
            <button className="relative w-9 h-9 rounded-full border border-gray-200 dark:border-white/10 flex items-center justify-center text-gray-500 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
              <FiBell className="w-4 h-4" />
              <span className="absolute top-1.5 right-2 w-1.5 h-1.5 rounded-full bg-red-500" />
            </button>
            <button
              onClick={logout}
              className="hidden sm:inline-flex text-xs font-semibold text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-white/10 px-3.5 py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"
            >
              Sign out
            </button>
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8 max-w-[1400px] w-full mx-auto">
          {/* Hero + profile ring */}
          <div className="grid lg:grid-cols-3 gap-5">
            <motion.div
              {...fadeUp(0)}
              className="lg:col-span-2 relative overflow-hidden rounded-xl bg-gradient-to-br from-primary via-primary-dark to-accent-purple text-white p-6 sm:p-8"
            >
              <motion.div
                className="absolute -top-16 -right-10 w-64 h-64 rounded-full bg-white/10 blur-3xl"
                animate={{ scale: [1, 1.15, 1], x: [0, 10, 0] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.div
                className="absolute -bottom-20 left-10 w-56 h-56 rounded-full bg-accent-green/20 blur-3xl"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
              />
              <div className="relative z-10">
                <span className="inline-block text-[11px] font-semibold tracking-wide bg-white/15 px-2.5 py-1 rounded-full mb-4">
                  AI insights updated today
                </span>
                <h1 className="text-2xl sm:text-3xl font-bold">Welcome back, {firstName} 👋</h1>
                <p className="text-sm text-white/80 mt-3 max-w-md">
                  You have <span className="font-semibold text-white">12 scholarships</span> matched to your
                  profile and <span className="font-semibold text-white">2 deadlines</span> coming up this week.
                </p>
                <div className="flex flex-wrap gap-3 mt-6">
                  <button className="text-xs font-semibold bg-white text-primary px-4 py-2.5 rounded-xl hover:brightness-95 transition-all shadow-lg shadow-black/10">
                    View eligible scholarships
                  </button>
                  <Link
                    to="/complete-profile"
                    className="text-xs font-semibold border border-white/30 px-4 py-2.5 rounded-xl hover:bg-white/10 transition-colors"
                  >
                    Improve my match score
                  </Link>
                </div>
              </div>
            </motion.div>

            <motion.div {...fadeUp(0.08)} className={`${cardBase} p-6 flex flex-col items-center justify-center text-center gap-3`}>
              <p className="text-xs font-medium text-gray-500 dark:text-gray-400">Profile completion</p>
              <MatchRing value={profileCompletion} />
              <Link
                to="/complete-profile"
                className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:text-primary-dark transition-colors"
              >
                Complete your profile <FiChevronRight className="w-3.5 h-3.5" />
              </Link>
            </motion.div>
          </div>

          {/* Stat cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {statCards.map((s, i) => (
              <StatCard key={s.label} {...s} delay={0.05 * i} />
            ))}
          </div>

          {/* Trend chart + notifications */}
          <div className="grid lg:grid-cols-3 gap-5">
            <motion.div {...fadeUp(0.1)} className={`${cardBase} p-6 lg:col-span-2`}>
              <SectionHeader title="Your match growth" />
              <div className="h-52 sm:h-60 -ml-2">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={matchTrend} margin={{ top: 6, right: 8, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="matchFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.35} />
                        <stop offset="100%" stopColor="#3B82F6" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid vertical={false} stroke="currentColor" className="text-gray-100 dark:text-white/5" />
                    <XAxis
                      dataKey="month"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 11, fill: "#9CA3AF" }}
                    />
                    <Tooltip content={<CustomTooltip />} cursor={{ stroke: "#3B82F6", strokeDasharray: "4 4" }} />
                    <Area
                      type="monotone"
                      dataKey="matches"
                      stroke="#3B82F6"
                      strokeWidth={2.5}
                      fill="url(#matchFill)"
                      dot={{ r: 3, fill: "#3B82F6", strokeWidth: 0 }}
                      activeDot={{ r: 5 }}
                      animationDuration={1200}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            <motion.div {...fadeUp(0.15)} className={`${cardBase} p-6`}>
              <SectionHeader title="Notifications" />
              <div className="space-y-4">
                {notifications.map((n, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + i * 0.06 }}
                    className="flex gap-3 pl-3 border-l-2 border-gray-100 dark:border-white/10"
                  >
                    <div>
                      <p className="text-xs text-gray-700 dark:text-gray-300 leading-snug">{n.text}</p>
                      <p className="text-[11px] text-gray-400 mt-0.5">{n.time}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Eligible scholarships */}
          <motion.div {...fadeUp(0.12)} className={`${cardBase} p-6`}>
            <SectionHeader title="AI-matched scholarships" action="View all" />
            <div className="grid sm:grid-cols-2 gap-3">
              {eligibleScholarships.map((s, i) => (
                <motion.div
                  key={s.name}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.05 }}
                  className="group flex items-center justify-between gap-3 rounded-lg border border-gray-100 dark:border-white/[0.08] px-4 py-3.5 hover:border-primary/40 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="w-7 h-7 shrink-0 rounded-full flex items-center justify-center text-[11px] font-semibold text-gray-500 dark:text-gray-400 border border-gray-200 dark:border-white/15 group-hover:border-primary/50 group-hover:text-primary transition-colors">
                      {s.name.charAt(0)}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{s.name}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                        {s.provider} · {s.amount} · {s.deadline}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 text-xs font-semibold text-accent-green border border-accent-green/30 px-2 py-0.5 rounded-full tabular-nums">
                    {s.match}%
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Applications, deadlines, recommendations */}
          <div className="grid lg:grid-cols-3 gap-5">
            <motion.div {...fadeUp(0.1)} className={`${cardBase} p-6`}>
              <SectionHeader title="Application status" />
              <div className="space-y-4">
                {applicationStatus.map((a) => (
                  <div key={a.name} className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className={`w-2 h-2 rounded-full ${a.color} shrink-0`} />
                      <p className="text-xs font-medium text-gray-700 dark:text-gray-300 truncate">{a.name}</p>
                    </div>
                    <span className="shrink-0 text-[11px] font-semibold text-gray-500 dark:text-gray-400">
                      {a.stage}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div {...fadeUp(0.15)} className={`${cardBase} p-6`}>
              <SectionHeader title="Upcoming deadlines" />
              <div className="space-y-4">
                {deadlines.map((d) => (
                  <div key={d.name} className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <FiCalendar className={`w-3.5 h-3.5 shrink-0 ${d.urgent ? "text-red-500" : "text-gray-400"}`} />
                      <p className="text-xs font-medium text-gray-700 dark:text-gray-300 truncate">{d.name}</p>
                    </div>
                    <span className={`shrink-0 text-[11px] font-semibold ${d.urgent ? "text-red-500" : "text-gray-400"}`}>
                      {d.date}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div {...fadeUp(0.2)} className={`${cardBase} p-6`}>
              <SectionHeader title="Recommended for you" />
              <div className="space-y-4">
                {aiRecommendations.map((r, i) => (
                  <div key={r.name} className="flex gap-3">
                    <span className="text-[11px] font-medium text-gray-300 dark:text-gray-600 tabular-nums pt-0.5 w-3 shrink-0">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="text-xs font-medium text-gray-700 dark:text-gray-300">{r.name}</p>
                      <p className="text-[11px] text-gray-400 mt-0.5">{r.reason}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Saved scholarships */}
          <motion.div {...fadeUp(0.1)} className={`${cardBase} p-6 mb-8`}>
            <SectionHeader title="Saved scholarships" action="View all" />
            {savedScholarships.length === 0 ? (
              <p className="text-xs text-gray-400">You haven't saved any scholarships yet.</p>
            ) : (
              <div className="grid sm:grid-cols-2 gap-3">
                {savedScholarships.map((s) => (
                  <div
                    key={s.name}
                    className="flex items-center justify-between gap-3 rounded-lg border border-gray-100 dark:border-white/[0.08] px-4 py-3.5"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent-purple shrink-0" />
                      <p className="text-xs font-medium text-gray-700 dark:text-gray-300 truncate">{s.name}</p>
                    </div>
                    <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 shrink-0 tabular-nums">
                      {s.amount}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
