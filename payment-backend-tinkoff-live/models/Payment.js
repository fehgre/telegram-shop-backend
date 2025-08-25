export default class Payment {
    constructor({ userId, amount, status, paymentId }) {
        this.userId = userId;
        this.amount = amount;
        this.status = status;
        this.paymentId = paymentId;
        this.createdAt = new Date();
        this.updatedAt = new Date();
    }
}