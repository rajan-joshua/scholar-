import express from "express";
import passport, { isGoogleAuthConfigured } from "../config/passport.js";
import { registerUser, loginUser, getMe } from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";
import generateToken from "../utils/generateToken.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/me", protect, getMe);

// @desc  Start Google OAuth flow
// @route GET /api/auth/google
router.get("/google", (req, res, next) => {
  if (!isGoogleAuthConfigured) {
    const frontendUrl = process.env.CLIENT_URL || "http://localhost:5173";
    return res.redirect(
      `${frontendUrl}/login?error=${encodeURIComponent(
        "Google sign-in isn't set up yet. Ask the site admin to add GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET."
      )}`
    );
  }
  passport.authenticate("google", { scope: ["profile", "email"], session: false })(req, res, next);
});

// @desc  Google OAuth callback
// @route GET /api/auth/google/callback
router.get(
  "/google/callback",
  (req, res, next) => {
    if (!isGoogleAuthConfigured) {
      const frontendUrl = process.env.CLIENT_URL || "http://localhost:5173";
      return res.redirect(`${frontendUrl}/login?error=Google+sign-in+is+not+configured`);
    }
    passport.authenticate("google", { session: false, failureRedirect: "/login" })(req, res, next);
  },
  (req, res) => {
    const frontendUrl = process.env.CLIENT_URL || "http://localhost:5173";
    const token = generateToken(req.user._id);
    // Hand the JWT to the frontend via a short-lived query param; the
    // frontend's /oauth-callback route stores it and fetches the profile.
    res.redirect(`${frontendUrl}/oauth-callback?token=${token}`);
  }
);

export default router;
