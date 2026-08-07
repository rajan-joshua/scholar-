import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import User from "../../../../scholarconnect/scholarconnect/backend/models/User.js";

// Only register the Google strategy if credentials are actually configured.
// Without this guard, missing env vars would crash the server on boot.
export const isGoogleAuthConfigured = Boolean(
  process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
);

if (isGoogleAuthConfigured) {
  passport.use(
    new GoogleStrategy(
      {
        clientID: process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        callbackURL:
          process.env.GOOGLE_CALLBACK_URL || "http://localhost:5000/api/auth/google/callback",
      },
      async (accessToken, refreshToken, profile, done) => {
        try {
          const email = profile.emails?.[0]?.value;
          if (!email) return done(new Error("Google account has no email"), null);

          // 1. Already linked by googleId
          let user = await User.findOne({ googleId: profile.id });

          // 2. Existing local account with the same email -> link it
          if (!user) {
            user = await User.findOne({ email });
            if (user) {
              user.googleId = profile.id;
              if (user.authProvider === "local" && !user.password) {
                user.authProvider = "google";
              }
              await user.save();
            }
          }

          // 3. Brand new user
          if (!user) {
            user = await User.create({
              name: profile.displayName || email.split("@")[0],
              email,
              googleId: profile.id,
              authProvider: "google",
              isEmailVerified: true,
            });
          }

          return done(null, user);
        } catch (err) {
          return done(err, null);
        }
      }
    )
  );
} else {
  console.warn(
    "⚠️  Google OAuth is not configured (GOOGLE_CLIENT_ID / GOOGLE_CLIENT_SECRET missing in .env). " +
      "The 'Continue with Google' button will show a friendly error until you add them."
  );
}

export default passport;
