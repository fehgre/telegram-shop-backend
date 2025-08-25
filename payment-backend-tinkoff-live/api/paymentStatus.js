import { connectDB } from "../config/db.js";

export default async function handler(req, res) {
    if (req.method !== "GET") return res.status(405).send("Method Not Allowed");
    const { paymentId } = req.query;
    if (!paymentId) return res.status(400).json({ error: "Не указан paymentId" });

    const db = await connectDB();
    const payment = await db.collection("payments").findOne({ paymentId });
    if (!payment) return res.status(404).json({ error: "Платёж не найден" });
    res.json(payment);
}