import User, { ROLES } from "../models/User.js";

export async function createUser(req, res) {
  const { name, email, password, role } = req.body;
  if (role && !ROLES.includes(role)) return res.status(400).json({ message: "Role inválida" });
  const exists = await User.findOne({ email });
  if (exists) return res.status(409).json({ message: "E-mail já registrado" });
  const user = await User.create({ name, email, password, role: role || "analista" });
  res.status(201).json({ id: user._id, name: user.name, email: user.email, role: user.role });
}

export async function setRole(req, res) {
  const { id } = req.params;
  const { role } = req.body;
  const updated = await User.findByIdAndUpdate(id, { role }, { new: true }).select("-password");
  if (!updated) return res.status(404).json({ message: "Usuário não encontrado" });
  res.json(updated);
}

export async function listUsers(_req, res) {
  const users = await User.find().select("-password");
  res.json(users);
}
