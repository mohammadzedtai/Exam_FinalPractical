import express from "express";
import { createTask, deleteTask, getTask, getTasks, updateTask, userLogin, userRegister } from "../controllers/authController.js";

export const userRoutes = express.Router();

userRoutes.post("/register", userRegister);
userRoutes.get("/login", userLogin)
userRoutes.post("/create",  createTask);
userRoutes.get("/get",  getTasks);
userRoutes.get("/getk/:id",  getTask);
userRoutes.put("/updete/:id",  updateTask);
userRoutes.delete("/delete/:id",  deleteTask);