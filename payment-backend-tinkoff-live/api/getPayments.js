import { connectDB } from "../config/db.js";

export default async function handler(req, res) {
    if (req.method !== "GET") return res.status(405).send("Method Not Allowed");
    if (req.headers["x-admin-key"] !== process.env.ADMIN_KEY) return res.status(403).send("Forbidden");

    const { status, userId } = req.query;
    const db = await connectDB();
    const filter = {};
    if (status) filter.status = status;
    if (userId) filter.userId = userId;

    try {
        const payments = await db.collection("payments").find(filter).sort({ createdAt: -1 }).toArray();
        const summary = await db.collection("payments").aggregate([
            { $group: { _id: "$status", total: { $sum: "$amount" }, count: { $sum: 1 } } }
        ]).toArray();

        res.status(200).json({ payments, summary });
    } catch (err) {
        res.status(500).json({ error: "Ошибка получения платежей" });
    }
}