import express from 'express';
import cors from 'cors';

import authRouter from "./routes/auth.routes.js";
import transactionRouter from "./routes/transaction.routes.js";
import dashboardRoutes from "./routes/dashboard.routes.js";

import profileRoutes from "./routes/profile.routes.js";
import portfolioRoutes from "./routes/portfolio.routes.js";
import settingsRoutes from "./routes/settings.routes.js";


const app = express();

// Global Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRouter);
app.use("/api/transaction", transactionRouter);
app.use("/api/dashboard", dashboardRoutes);

app.use("/api/v1/profile", profileRoutes);
app.use("/api/v1/portfolio", portfolioRoutes);
app.use("/api/v1/settings", settingsRoutes);

export default app;