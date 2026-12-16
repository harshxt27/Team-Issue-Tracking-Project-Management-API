
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import projectRoutes from "./routes/projectRoutes.js";
import authRoutes from "./routes/authRoutes.js";

const app = express();

// Middleware
app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);
app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan("dev"));

// Health check
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "IssueFlow API is running!",
        timestamp: new Date()
    });
});

// Authentication routes
app.use("/api/auth", authRoutes);

export default app;
