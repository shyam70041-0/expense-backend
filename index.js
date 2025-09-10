// index.js
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const expensesRouter = require("./routes/expenses");

const app = express();
app.use(express.json());

// ✅ Allowed origins
const allowedOrigins = [
  process.env.FRONTEND_URL,       // main Vercel frontend
  process.env.FRONTEND_URL_WWW,   // optional www
  "http://localhost:5173",        // local dev
  "http://localhost:3000"
].filter(Boolean);

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        console.log("❌ CORS blocked:", origin);
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  })
);

// ✅ Health check route
app.get("/api/health", (req, res) => res.json({ ok: true }));

// ✅ API routes
app.use("/api/expenses", expensesRouter);

// ✅ Default route (for testing backend root)
app.get("/", (req, res) => {
  res.send("🚀 Expense Tracker Backend is running!");
});

const PORT = process.env.PORT || 4000;

// ✅ Mongoose connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected");
    app.listen(PORT, () =>
      console.log(`🚀 Server running on port ${PORT}`)
    );
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err);
    process.exit(1);
  });
