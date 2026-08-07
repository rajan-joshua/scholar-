import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import {
  FiGrid,
  FiSearch,
  FiBookmark,
  FiFileText,
  FiFolder,
  FiSettings,
  FiX,
} from "react-icons/fi";

const navItems = [
  { icon: FiGrid, label: "Dashboard", to: "/dashboard" },
  { icon: FiSearch, label: "Explore", to: "/scholarships" },
  { icon: FiBookmark, label: "Saved", to: "/dashboard" },
  { icon: FiFileText, label: "Applications", to: "/dashboard" },
  { icon: FiFolder, label: "Documents", to: "/dashboard" },
  { icon: FiSettings, label: "Settings", to: "/dashboard" },
];

const NavList = ({ pathname, onNavigate }) => (
  <nav className="flex flex-col gap-1 px-3">
    {navItems.map(({ icon: Icon, label, to }) => {
      const active = pathname === to && label === "Dashboard";
      return (
        <Link
          key={label}
          to={to}
          onClick={onNavigate}
          className={`group relative flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
            active
              ? "text-primary"
              : "text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
          }`}
        >
          {active && (
            <motion.span
              layoutId="sidebar-active"
              className="absolute inset-0 rounded-xl bg-primary/10 dark:bg-primary/15"
              transition={{ type: "spring", stiffness: 400, damping: 32 }}
            />
          )}
          <Icon className="relative w-4 h-4 shrink-0" />
          <span className="relative">{label}</span>
        </Link>
      );
    })}
  </nav>
);

const SidebarBrand = () => (
  <Link to="/" className="flex items-center gap-2 px-4">
    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent-purple flex items-center justify-center text-white text-sm font-bold shrink-0">
      S
    </div>
    <span className="font-semibold text-gray-900 dark:text-white">ScholarConnect</span>
  </Link>
);

const Sidebar = ({ mobileOpen, onClose }) => {
  const { pathname } = useLocation();

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-60 lg:shrink-0 lg:border-r lg:border-gray-200 lg:dark:border-white/10 lg:py-6 lg:gap-8">
        <SidebarBrand />
        <NavList pathname={pathname} />
      </aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
              className="fixed inset-y-0 left-0 z-50 w-72 bg-white dark:bg-[#0b0b12] py-6 gap-8 flex flex-col lg:hidden"
            >
              <div className="flex items-center justify-between px-4">
                <SidebarBrand />
                <button
                  onClick={onClose}
                  aria-label="Close menu"
                  className="w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:bg-gray-100 dark:hover:bg-white/10"
                >
                  <FiX className="w-4 h-4" />
                </button>
              </div>
              <NavList pathname={pathname} onNavigate={onClose} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Sidebar;
