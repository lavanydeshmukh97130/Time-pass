import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import jwt from "jsonwebtoken";
import helmet from "helmet";

const app = express();
dotenv.config();
const PORT = process.env.PORT || 4000;

app.use(helmet());
app.use(cors({
  origin: process.env.ALLOWED_ORIGIN ? process.env.ALLOWED_ORIGIN.split(',') : '*'
}));
app.use(express.json());

const inquirySchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true },
    mobile: { type: String, required: true, trim: true },
    email: { type: String, default: "", trim: true },
    requirement: { type: String, default: "", trim: true },
    message: { type: String, default: "", trim: true }
  },
  { timestamps: true }
);

const Inquiry = mongoose.model("Inquiry", inquirySchema);
let useMemoryFallback = false;
const memoryInquiries = [];
const ADMIN_USERNAME = process.env.ADMIN_USERNAME || "";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "";
const JWT_SECRET = process.env.JWT_SECRET || "";

const authenticateOwner = (req, res, next) => {
  const authHeader = req.headers.authorization || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : "";
  if (!token) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  try {
    jwt.verify(token, JWT_SECRET);
    return next();
  } catch {
    return res.status(401).json({ error: "Unauthorized" });
  }
};

app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

app.post("/api/admin/login", (req, res) => {
  const { username, password } = req.body || {};

  if (!ADMIN_USERNAME || !ADMIN_PASSWORD || !JWT_SECRET) {
    return res.status(500).json({ error: "Admin credentials are not configured." });
  }

  if (username !== ADMIN_USERNAME || password !== ADMIN_PASSWORD) {
    return res.status(401).json({ error: "Invalid credentials." });
  }

  const token = jwt.sign({ role: "owner", username }, JWT_SECRET, { expiresIn: "12h" });
  return res.json({ success: true, token });
});

app.post("/api/inquiries", async (req, res) => {
  const { fullName, mobile, email, requirement, message } = req.body || {};
  if (!fullName || !mobile) {
    return res.status(400).json({ error: "fullName and mobile are required." });
  }

  try {
    if (useMemoryFallback) {
      const inquiry = {
        _id: Date.now().toString(),
        fullName,
        mobile,
        email: email || "",
        requirement: requirement || "",
        message: message || "",
        createdAt: new Date().toISOString()
      };
      memoryInquiries.unshift(inquiry);
      return res.status(201).json({ success: true, inquiry, source: "memory" });
    }

    const inquiry = await Inquiry.create({
      fullName,
      mobile,
      email: email || "",
      requirement: requirement || "",
      message: message || ""
    });
    return res.status(201).json({ success: true, inquiry, source: "mongodb" });
  } catch {
    return res.status(500).json({ error: "Could not save inquiry." });
  }
});

app.get("/api/inquiries", authenticateOwner, async (_req, res) => {
  try {
    if (useMemoryFallback) {
      return res.json({ success: true, inquiries: memoryInquiries, source: "memory" });
    }

    const inquiries = await Inquiry.find().sort({ createdAt: -1 }).lean();
    return res.json({ success: true, inquiries, source: "mongodb" });
  } catch {
    return res.status(500).json({ error: "Could not fetch inquiries." });
  }
});

const MONGO_URI = process.env.MONGO_URI;
const startServer = () => {
  if (!ADMIN_USERNAME || !ADMIN_PASSWORD || !JWT_SECRET) {
    console.warn("Admin auth env vars are missing. Set ADMIN_USERNAME, ADMIN_PASSWORD and JWT_SECRET.");
  }
  app.listen(PORT, () => {
    console.log(`Backend running on http://localhost:${PORT}`);
  });
};

if (!MONGO_URI) {
  useMemoryFallback = true;
  console.warn("MONGO_URI not found. Running in memory fallback mode.");
  startServer();
} else {
  mongoose
    .connect(MONGO_URI)
    .then(() => {
      console.log("Connected to MongoDB.");
      startServer();
    })
    .catch(() => {
      useMemoryFallback = true;
      console.warn("MongoDB connection failed. Running in memory fallback mode.");
      startServer();
    });
}
