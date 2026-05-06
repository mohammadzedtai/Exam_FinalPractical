import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: "String",
      required: true,
    },
    email: {
      type: "String",
      required: true,
      unique: true,
    },
    password: {
      type: "String",
      required: true,
    },
  },
  { timestamps: true },
);

export const User = mongoose.model("userRegister", userSchema);


const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: String ,
  status: {
    type: String,
    enum: ["pending", "completed"],
    default: "pending"
  },
  priority: {
    type: String,
    enum: ["low", "medium", "high"]
  },
  deadline: Date,
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }
}, { timestamps: true });
  
export  const Tasks =  mongoose.model("Task", taskSchema); 