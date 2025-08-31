import dotenv from 'dotenv';
dotenv.config();
import express, { urlencoded } from 'express';
import { connectDb } from './config/db.js';
const app = express();
const PORT = process.env.PORT || 8000;
connectDb();

import userRoutes from './routes/user.route.js';
app.use(express.json());
app.use(urlencoded({ extended: true }));



app.use("/api/v1/",userRoutes)
app.listen(PORT, () => {
    console.log(`User Service is running on http://localhost:${PORT}`);
});