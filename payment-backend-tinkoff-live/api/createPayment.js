import { connectDB } from "../config/db.js";
import Payment from "../models/Payment.js";
import { initPayment } from "../services/paymentService.js";
import { sendTelegramAlert } from "../utils/sendTelegramAlert.js";
import cors from "cors";

const corsMiddleware = cors({ origin: "*" });

export default async function handler(req, res) {
    corsMiddleware(req, res, async () => {
        if (req.method !== "POST") return res.status(405).send("Method Not Allowed");
        const { userId, amount } = req.body;
        if (!userId || !amount || amount <= 0) return res.status(400).json({ error: "Некорректные данные" });

        try {
            const data = await initPayment(amount, userId);
            const db = await connectDB();
            await db.collection("payments").insertOne(new Payment({
                userId,
                amount,
                status: "pending",
                paymentId: data.PaymentId
            }));

            res.status(200).json({ paymentURL: data.PaymentURL, paymentId: data.PaymentId });
        } catch (err) {
            console.error(err);
            await sendTelegramAlert("Ошибка создания платежа: " + err.message);
            res.status(500).json({ error: err.message });
        }
    });
}