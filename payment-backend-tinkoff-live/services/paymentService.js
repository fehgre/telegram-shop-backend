import axios from "axios";
import crypto from "crypto";
import { TERMINAL_KEY, SECRET_KEY } from "../config/paymentProvider.js";

export function generateToken(params) {
    const sortedKeys = Object.keys(params).sort();
    let str = sortedKeys.map(k => params[k]).join('') + SECRET_KEY;
    return crypto.createHash('sha256').update(str).digest('hex');
}

export async function initPayment(amount, userId) {
    const orderId = Date.now().toString();
    const params = {
        TerminalKey: TERMINAL_KEY,
        Amount: amount * 100,
        OrderId: orderId,
        Description: "Оплата через Tinkoff",
        CustomerKey: userId
    };
    params.Token = generateToken(params);

    const response = await axios.post("https://securepay.tinkoff.ru/v2/Init", params);
    if (!response.data.Success) throw new Error(response.data.Message || "Ошибка Tinkoff Init");

    return response.data;
}

export function verifyWebhook(payload) {
    const token = payload.Token;
    const checkPayload = { ...payload };
    delete checkPayload.Token;
    const calculated = generateToken(checkPayload);
    return token === calculated;
}