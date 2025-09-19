import Product from "../models/Product.js";

// CRUD protegido com permissões
export async function createProduct(req, res) {
  const { nome, descricao, preco, quantidade } = req.body;
  const product = await Product.create({
    nome, descricao, preco, quantidade, usuario: req.user._id
  });
  res.status(201).json(product);
}

export async function listProducts(req, res) {
  const { q } = req.query; // filtro por nome
  const filter = q ? { nome: { $regex: q, $options: "i" } } : {};
  const products = await Product.find(filter).populate("usuario", "name email role");
  res.json(products);
}

export async function getProduct(req, res) {
  const p = await Product.findById(req.params.id);
  if (!p) return res.status(404).json({ message: "Produto não encontrado" });
  res.json(p);
}

export async function updateProduct(req, res) {
  const { id } = req.params;
  const { nome, descricao, preco, quantidade } = req.body;
  const updated = await Product.findByIdAndUpdate(
    id, { nome, descricao, preco, quantidade }, { new: true }
  );
  if (!updated) return res.status(404).json({ message: "Produto não encontrado" });
  res.json(updated);
}

export async function deleteProduct(req, res) {
  const { id } = req.params;
  const deleted = await Product.findByIdAndDelete(id);
  if (!deleted) return res.status(404).json({ message: "Produto não encontrado" });
  res.json({ ok: true });
}


export async function listProductsAPI(req, res) {
  const { q } = req.query;
  const filter = q ? { nome: { $regex: q, $options: "i" } } : {};
  const products = await Product.find(filter);
  res.json(products);
}
