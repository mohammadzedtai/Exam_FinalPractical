import express, { Router } from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import { userRoutes } from "./router/authRoute.js";

const app = express();
app.use(express.json());
app.use("/api/auth", userRoutes);

dotenv.config();

await connectDB();
app.listen(process.env.PORT, () => {
  console.log(`server is runing in ${process.env.PORT}`);
});

