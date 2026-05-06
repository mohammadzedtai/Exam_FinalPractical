import {  Tasks, User } from "../models/User.js";
import bcrypt from "bcrypt";

export const userRegister = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if ((!name, !email, !password)) {
      return res.status(400).json({
        status: false,
        message: "all field required",
      });
    }

    const hashPassword = await bcrypt.hash(password, 10);

    const userRegistered = await User.create({
      name,
      email,
      password: hashPassword,
    });

    res.status(201).json({
      status: true,
      message: "user successfuly registerd",
      data: userRegistered,
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: `error in userContro ${error.message}`,
    });
  }
};

export const userLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    if ((!email, !password)) {
      return res.status(400).json({
        status: false,
        message: "all field required",
      });
    }

    const checkUser = await User.findOne({ email });

    if (!checkUser) {
      return res.status(404).json({
        status: false,
        message: "user not found",
      });
    }

    res.status(200).json({
      status: true,
      message: "user login",
      data: checkUser,
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: `error in usercontro ${error.message}`,
    });
  }
};

export const createTask = async (req, res) => {
  const task = await Tasks.create({ ...req.body, user: req.user });
  res.json(task);
};

export const getTasks = async (req, res) => {
  let { search, status, priority, sort, page = 1, limit = 5 } = req.query;

  let query = { Task: req.Task };

  if (search) query.title = { $regex: search, $options: "i" };
  if (status) query.status = status;
  if (priority) query.priority = priority;

  const skip = (page - 1) * limit;

  const tasks = await Tasks.find(query)
    .sort(sort ? { [sort]: 1 } : {})
    .skip(skip)
    .limit(Number(limit));

  const total = await Tasks.countDocuments(query);

  res.json({
    success: true,
    data: tasks,
    page: Number(page),
    limit: Number(limit),
    total
  });
};

export const getTask = async (req, res) => {
  const task = await Tasks.findOne({ _id: req.params.id, user: req.user });
  res.json(task);
};

export const updateTask = async (req, res) => {
  const task = await Tasks.findOneAndUpdate(
    { _id: req.params.id, user: req.user },
    req.body,
    { new: true }
  );
  res.json(task);
};

export const deleteTask = async (req, res) => {
  await Tasks.findOneAndDelete({ _id: req.params.id, user: req.user });
  res.json({ message: "Deleted" });
};