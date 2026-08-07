import { useEffect, useRef, useState } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import { useAuth } from "../../../../../scholarconnect/scholarconnect/frontend/src/context/AuthContext";

const OAuthCallback = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { fetchMe } = useAuth();
  const [error, setError] = useState("");
  const ran = useRef(false);

  useEffect(() => {
    if (ran.current) return;
    ran.current = true;

    const token = searchParams.get("token");
    if (!token) {
      setError("Google sign-in didn't return a token. Please try again.");
      return;
    }

    localStorage.setItem("token", token);
    fetchMe()
      .then((user) => {
        const isProfileComplete = Boolean(user?.profile?.course && user?.profile?.institution);
        navigate(isProfileComplete ? "/dashboard" : "/complete-profile", { replace: true });
      })
      .catch(() => {
        localStorage.removeItem("token");
        setError("Couldn't finish signing you in. Please try again.");
      });
  }, [searchParams, navigate, fetchMe]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-white dark:bg-[#0b0b12]">
      {error ? (
        <div className="text-center max-w-sm px-6">
          <p className="text-sm text-red-500 mb-4">{error}</p>
          <Link to="/login" className="text-sm font-semibold text-primary hover:text-primary-dark">
            Back to login
          </Link>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-3">
          <span className="w-8 h-8 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
          <p className="text-sm text-gray-500 dark:text-gray-400">Signing you in…</p>
        </div>
      )}
    </div>
  );
};

export default OAuthCallback;
