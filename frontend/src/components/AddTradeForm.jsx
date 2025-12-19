import React, { useState } from "react";
import detectBias from "../utils/detectBias";

export default function AddTradeForm({ onAddTrade }) {
    const [form, setForm] = useState({
        date: "",
        symbol: "",
        type: "Buy",
        quantity: "",
        price: "",
        reason: "",

    });

    // Calculate total
    const total =
        Number(form.quantity) && Number(form.price)
            ? (Number(form.quantity) * Number(form.price)).toFixed(2)
            : "0.00";

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!form.date || !form.symbol || !form.quantity || !form.price) return;

        try {
            const res = await fetch("http://localhost:5000/api/trades/get");
            const prevTrades = await res.json();

            const bias = detectBias(form, prevTrades);

            const quantity = parseInt(form.quantity) || 0;
            const price = parseFloat(form.price) || 0;

            let pnl = null;
            if (form.type === "Sell") {
                // Find the last Buy trade for the same symbol
                const lastBuy = prevTrades.find(
                    (trade) => trade.symbol === form.symbol && trade.type === "Buy"
                );

                if (lastBuy) {
                    pnl = (price - lastBuy.price) * quantity;
                }else{
                    return alert("No previous Buy trade found for this symbol.");
                }
            }


            const tradeData = {
                ...form,
                quantity,
                price,
                total: quantity * price,
                bias,
                pnl
            };

            const saveRes = await fetch("http://localhost:5000/api/trades/upload", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(tradeData),
            });

            if (saveRes.ok) {
                if (onAddTrade) onAddTrade();
                setForm({ date: "", symbol: "", type: "Buy", quantity: "", price: "", reason: "" });
                alert("Trade added successfully!");
            } else {
                alert("Failed to add trade.");
            }
        } catch (err) {
            alert("Error submitting trade.");
        }
    };



    return (
        <form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl shadow p-8 max-w-5xl mx-auto mb-8 border"
        >
            <h2 className="text-2xl font-bold mb-1">Add New Trade</h2>
            <div className="text-gray-500 mb-6">
                Manually enter individual trades for analysis
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-4">
                <div>
                    <label className="block font-semibold mb-1">Date</label>
                    <input
                        type="date"
                        name="date"
                        value={form.date}
                        onChange={handleChange}
                        className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-200"
                        required
                    />
                </div>
                <div>
                    <label className="block font-semibold mb-1">Stock Symbol</label>
                    <input
                        type="text"
                        name="symbol"
                        value={form.symbol}
                        onChange={handleChange}
                        placeholder="e.g., AAPL"
                        className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-200"
                        required
                    />
                </div>
                <div>
                    <label className="block font-semibold mb-1">Type</label>
                    <select
                        name="type"
                        value={form.type}
                        onChange={handleChange}
                        className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-200"
                    >
                        <option>Buy</option>
                        <option>Sell</option>
                    </select>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-4">
                <div>
                    <label className="block font-semibold mb-1">Quantity</label>
                    <input
                        type="number"
                        name="quantity"
                        value={form.quantity}
                        onChange={handleChange}
                        placeholder="100"
                        min="1"
                        className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-200"
                        required
                    />
                </div>
                <div>
                    <label className="block font-semibold mb-1">Price</label>
                    <input
                        type="number"
                        name="price"
                        value={form.price}
                        onChange={handleChange}
                        placeholder="185.50"
                        min="0"
                        step="0.01"
                        className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-200"
                        required
                    />
                </div>
                <div>
                    <label className="block font-semibold mb-1">Total</label>
                    <input
                        type="text"
                        value={`$${total}`}
                        readOnly
                        className="w-full border rounded-lg px-4 py-2 bg-gray-100 text-gray-500"
                        tabIndex={-1}
                    />
                </div>
            </div>
            <div className="mb-6">
                <label className="block font-semibold mb-1">
                    Reason for Trade (Optional)
                </label>
                <textarea
                    name="reason"
                    value={form.reason}
                    onChange={handleChange}
                    placeholder="Why did you make this trade? What was your strategy or reasoning?"
                    className="w-full border rounded-lg px-4 py-2 min-h-[60px] focus:outline-none focus:ring-2 focus:ring-blue-200"
                />
            </div>
            <button
                type="submit"
                className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
                Add Trade
            </button>
        </form>
    );
}