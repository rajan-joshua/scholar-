import { Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CompleteProfile from "./pages/CompleteProfile";
import OAuthCallback from "./pages/OAuthCallback";
import Dashboard from "./pages/Dashboard";

// Placeholder page — build this out next
const Scholarships = () => <div className="p-10">Scholarship Explorer</div>;

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/complete-profile" element={<CompleteProfile />} />
      <Route path="/oauth-callback" element={<OAuthCallback />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/scholarships" element={<Scholarships />} />
    </Routes>
  );
}

export default App;
