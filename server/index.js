import { configDotenv } from "dotenv";
import express from "express";
import cors from "cors";
import connectDB from "./config/db";

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

// Routes

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));