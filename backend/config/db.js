import mongoose from "mongoose";

const connectDB = async (app) => {
  if (!process.env.MONGO_URI) {
    console.error(
      "❌ MONGO_URI is not set in backend/.env — register/login will fail until this is fixed."
    );
    if (app) app.locals.dbState = "no-uri";
    return;
  }

  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    if (app) app.locals.dbState = "connected";

    mongoose.connection.on("error", (err) => {
      console.error(`MongoDB connection error: ${err}`);
      if (app) app.locals.dbState = "error";
    });

    mongoose.connection.on("disconnected", () => {
      console.warn("MongoDB disconnected. Attempting to reconnect is handled by the driver.");
      if (app) app.locals.dbState = "disconnected";
    });

    return conn;
  } catch (error) {
    // Common causes: wrong username/password, cluster hostname typo, or the
    // current IP isn't whitelisted in Atlas -> Network Access.
    console.error(`❌ Error connecting to MongoDB: ${error.message}`);
    console.error(
      "   Check backend/.env MONGO_URI, and in MongoDB Atlas make sure your IP is allowed under Network Access (0.0.0.0/0 for development)."
    );
    if (app) app.locals.dbState = "error";
    // Don't crash the whole process — keep the API up so /api/health and the
    // frontend can surface a clear error instead of a bare connection-refused.
  }
};

export default connectDB;
