import express from 'express';
import cors from 'cors';

import authRouter from "./routes/auth.routes.js";
import transactionRouter from "./routes/transaction.routes.js";
import dashboardRoutes from "./routes/dashboard.routes.js";


const app = express();

// Global Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRouter);
app.use("/api/transaction", transactionRouter);
app.use("/api/dashboard", dashboardRoutes);

export default app;