import mongoose from "mongoose";

export async function connectDB(uri) {
    try {
        await mongoose.connect(uri)
        console.log("✅ MongoDB conectado")
    } catch (err) {
        console.error("❌ Erro ao conectar no MongoDB", err);
        process.exit(1)
    }
}