import { Link } from "react-router-dom";

const LandingPage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <nav className="flex items-center justify-between px-6 lg:px-14 py-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent-purple flex items-center justify-center text-white text-sm font-bold">
            S
          </div>
          <span className="font-semibold text-gray-900 dark:text-white">ScholarConnect</span>
        </div>
        <div className="flex items-center gap-3">
          <Link
            to="/login"
            className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white px-4 py-2 rounded-lg transition-colors"
          >
            Sign in
          </Link>
          <Link
            to="/register"
            className="text-sm font-semibold text-white bg-gradient-to-r from-primary to-accent-purple px-4 py-2 rounded-xl shadow-md shadow-primary/25 hover:shadow-primary/40 hover:brightness-105 transition-all"
          >
            Get started
          </Link>
        </div>
      </nav>

      <div className="flex-1 flex flex-col items-center justify-center gap-5 px-6 text-center -mt-20">
        <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-primary to-accent-purple bg-clip-text text-transparent">
          ScholarConnect
        </h1>
        <p className="text-gray-500 dark:text-gray-400 max-w-xl">
          AI &amp; ML powered scholarship eligibility and application platform.
        </p>

        <div className="flex items-center gap-3 mt-4">
          <Link
            to="/register"
            className="text-sm font-semibold text-white bg-gradient-to-r from-primary to-accent-purple px-6 py-3 rounded-xl shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:brightness-105 transition-all"
          >
            Get started free
          </Link>
          <Link
            to="/login"
            className="text-sm font-semibold text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-white/15 px-6 py-3 rounded-xl hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"
          >
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;