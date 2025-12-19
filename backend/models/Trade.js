import mongoose from "mongoose";

const tradeSchema = new mongoose.Schema({
    date: String,
    symbol: String,
    type: String,
    quantity: Number,
    price: Number,
    total: Number,
    reason: String,
    bias: String,
    pnl: Number,
}, { timestamps: true  });

const Trade = mongoose.model("Trade", tradeSchema);

export default Trade;