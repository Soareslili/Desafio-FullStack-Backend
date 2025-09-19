import jwt from "jsonwebtoken";
import User from "../models/User.js";

function signToken(user) {
  return jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "7d" });
}


export async function register(req, res) {
  try {
    const { name, email, password } = req.body;
    const exists = await User.findOne({ email });
    if (exists) return res.status(409).json({ message: "E-mail já registrado" });
    const user = await User.create({ name, email, password, role: "analista" });
    const token = signToken(user);
    res.status(201).json({ token, user: { id: user._id, name, email, role: user.role } });
  } catch (e) {
    res.status(400).json({ message: "Erro ao registrar", error: e.message });
  }
}

export async function login(req, res) {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user || !(await user.comparePassword(password))) {
    return res.status(401).json({ message: "Credenciais inválidas" });
  }
  const token = signToken(user);
  res.json({ token, user: { id: user._id, name: user.name, email, role: user.role } });
}

export async function me(req, res) {
  res.json({ user: req.user });
}
