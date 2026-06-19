import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import connectDB from "./config/db.js";
import propertyRoutes from "./routes/properties.js";
import authRoutes from "./routes/auth.js";
import Lead from "./models/Lead.js";

// Load environment variables
dotenv.config();

// Connect to database
connectDB();

const app = express();

// ========================
// GLOBAL MIDDLEWARE
// ========================
app.use(cors());
app.use(express.json());

// Security headers
app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  next();
});

// ========================
// API ROUTES
// ========================
app.use("/api/properties", propertyRoutes);
app.use("/api/auth", authRoutes);

// Contact intake endpoint
app.post("/api/contact", async (req, res, next) => {
  try {
    const { name, email, message } = req.body;
    
    if (!name || !email || !message) {
      return res.status(400).json({ 
        success: false, 
        message: "All fields (name, email, message) are required." 
      });
    }

    const savedLead = await Lead.create({ name, email, message });
    
    res.status(201).json({ 
      success: true, 
      message: "Lead recorded securely! An agent will notify you shortly.", 
      data: savedLead 
    });
  } catch (error) {
    next(error);
  }
});

// Health check endpoint
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Trustra Realty API is running smoothly 🚀",
    timestamp: new Date().toISOString()
  });
});

// ========================
// 404 HANDLER
// ========================
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found"
  });
});

// ========================
// GLOBAL ERROR HANDLER
// ========================
app.use((err, req, res, next) => {
  console.error("🚨 Global Server Error:", err);

  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error"
  });
});

// ========================
// START SERVER
// ========================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
