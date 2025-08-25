import { connectDB } from "../config/db.js";
import { sendTelegramAlert } from "../utils/sendTelegramAlert.js";
import { verifyWebhook } from "../services/paymentService.js";

export const config = { api: { bodyParser: false } };

export default async function handler(req, res) {
    try {
        const chunks = [];
        req.on("data", chunk => chunks.push(chunk));
        req.on("end", async () => {
            const rawBody = Buffer.concat(chunks).toString();
            const payload = JSON.parse(rawBody);

            if (!verifyWebhook(payload)) return res.status(400).send("Invalid Token");

            const db = await connectDB();
            const status = payload.Status === "CONFIRMED" ? "success" : "failed";
            await db.collection("payments").updateOne({ paymentId: payload.PaymentId }, { $set: { status, updatedAt: new Date() } });
            await sendTelegramAlert(`Платёж ${status}: ${payload.PaymentId}`);
            res.json({ received: true });
        });
    } catch (err) {
        console.error(err);
        res.status(500).send("Error");
    }
}