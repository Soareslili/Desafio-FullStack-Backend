import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    nome: { type: String, required: true, trim: true },
    descricao: { type: String, default: "" },
    preco: { type: mongoose.Schema.Types.Decimal128, required: true },
    quantidade: { type: Number, required: true, min: 0 },
    usuario: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    dataCriacao: { type: Date, default: Date.now }
  },
  { toJSON: { getters: true }, toObject: { getters: true } }
);


productSchema.set("toJSON", {
  transform: (_, ret) => {
    if (ret.preco) ret.preco = Number(ret.preco.toString());
    ret.id = ret._id;
    delete ret._id;
    delete ret.__v;
    return ret;
  }
});

export default mongoose.model("Product", productSchema);
