import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import * as dotenv from "dotenv";

// import authRoutes from "./modules/auth/auth.routes";
// import logRoutes from "./modules/logs/logs.routes";
// import metricRoutes from "./modules/metrics/metrics.routes";
// import alertRoutes from "./modules/alerts/alerts.routes";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan("dev"));

// app.use("/api/auth", authRoutes);
// app.use("/api/logs", logRoutes);
// app.use("/api/metrics", metricRoutes);
// app.use("/api/alerts", alertRoutes);

app.get("/", (_, res) => res.send("🚀 DevPulse API Running"));

export default app;
