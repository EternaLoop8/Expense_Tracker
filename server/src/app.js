import express from 'express';
import cors from 'cors';

import authRouter from "./routes/auth.routes.js"

const app = express();

// Global Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRouter)

export default app;