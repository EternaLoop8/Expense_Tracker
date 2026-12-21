import express from 'express';
import cors from 'cors';

const app = express();

// Global Middleware
app.use(cors());
app.use(express.json());

// Routes
// Example: app.use('/api/users', userRoutes);

export default app;
