import Product from "../models/Product.js";

/* Helpers */
function toNumberOrNull(v) {
  if (v === null || v === undefined || v === "") return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}

/* POST /products  (analista, supervisor) */
export async function createProduct(req, res) {
  try {
    const { nome, descricao = "", preco, quantidade } = req.body;

    // validações simples antes do Mongoose (mensagens claras)
    if (!nome || typeof nome !== "string") {
      return res.status(400).json({ message: "Campo 'nome' é obrigatório" });
    }
    const precoNum = toNumberOrNull(preco);
    if (precoNum === null) {
      return res.status(400).json({ message: "Campo 'preco' é obrigatório e deve ser número" });
    }
    const qtdNum = toNumberOrNull(quantidade);
    if (qtdNum === null) {
      return res.status(400).json({ message: "Campo 'quantidade' é obrigatório e deve ser número" });
    }

    const product = await Product.create({
      nome: nome.trim(),
      descricao: String(descricao || ""),
      preco: precoNum,
      quantidade: qtdNum,
      usuario: req.user._id,
    });

    return res.status(201).json(product);
  } catch (e) {
    console.error("ERRO createProduct:", e);
    return res.status(400).json({ message: "Erro ao criar produto", error: e.message });
  }
}

/* GET /products  (autenticado)  ?q=nome */
export async function listProducts(req, res) {
  try {
    const { q } = req.query;
    const filter = q ? { nome: { $regex: q, $options: "i" } } : {};
    const products = await Product.find(filter).populate("usuario", "name email role");
    return res.json(products);
  } catch (e) {
    console.error("ERRO listProducts:", e);
    return res.status(500).json({ message: "Erro ao listar produtos" });
  }
}

/* GET /products/:id  (autenticado) */
export async function getProduct(req, res) {
  try {
    const p = await Product.findById(req.params.id);
    if (!p) return res.status(404).json({ message: "Produto não encontrado" });
    return res.json(p);
  } catch (e) {
    console.error("ERRO getProduct:", e);
    return res.status(400).json({ message: "ID inválido" });
  }
}

/* PUT /products/:id  (supervisor) */
export async function updateProduct(req, res) {
  try {
    const { id } = req.params;
    const { nome, descricao, preco, quantidade } = req.body;

    const update = {};
    if (nome !== undefined) {
      if (!nome) return res.status(400).json({ message: "Campo 'nome' não pode ser vazio" });
      update.nome = String(nome).trim();
    }
    if (descricao !== undefined) update.descricao = String(descricao || "");
    if (preco !== undefined) {
      const n = toNumberOrNull(preco);
      if (n === null) return res.status(400).json({ message: "Campo 'preco' deve ser número" });
      update.preco = n;
    }
    if (quantidade !== undefined) {
      const n = toNumberOrNull(quantidade);
      if (n === null) return res.status(400).json({ message: "Campo 'quantidade' deve ser número" });
      update.quantidade = n;
    }

    const updated = await Product.findByIdAndUpdate(id, update, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ message: "Produto não encontrado" });
    return res.json(updated);
  } catch (e) {
    console.error("ERRO updateProduct:", e);
    return res.status(400).json({ message: "Erro ao atualizar produto", error: e.message });
  }
}

/* DELETE /products/:id  (supervisor) */
export async function deleteProduct(req, res) {
  try {
    const { id } = req.params;
    const deleted = await Product.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ message: "Produto não encontrado" });
    return res.json({ ok: true });
  } catch (e) {
    console.error("ERRO deleteProduct:", e);
    return res.status(400).json({ message: "Erro ao excluir produto", error: e.message });
  }
}

/* GET /api/produtos  (somente leitura, autenticado) */
export async function listProductsAPI(req, res) {
  try {
    const { q } = req.query;
    const filter = q ? { nome: { $regex: q, $options: "i" } } : {};
    const products = await Product.find(filter);
    return res.json(products);
  } catch (e) {
    console.error("ERRO listProductsAPI:", e);
    return res.status(500).json({ message: "Erro ao consultar API de produtos" });
  }
}
