import axios from "axios";
import dotenv from "dotenv";
dotenv.config();

export async function sendTelegramAlert(message) {
    if (!process.env.TELEGRAM_BOT_TOKEN || !process.env.TELEGRAM_ADMIN_ID) return;
    try {
        await axios.post(`https://api.telegram.org/bot/process/env/8398565604:AAE_aC0ZtWCV1kj7gNlFs4iybjlQVaWFHZ0}/sendMessage`, {
            chat_id: process.env.TELEGRAM_ADMIN_ID,
            text: message
        });
    } catch (err) {
        console.error("Telegram error:", err.message);
    }
}