import React, { useState,useEffect } from "react";
import Papa from "papaparse";
import AddTradeForm from "../components/AddTradeForm";

// const sampleRows = [
//   {
//     Date: "Jan 15, 2024",
//     Symbol: "AAPL",
//     Type: "BUY",
//     Quantity: 100,
//     Price: 185.5,
//     Total: 18550,
//     PnL: 250,
//     Bias: "Overtrading",
//     Reason: "Following market ..."
//   },
//   {
//     Date: "Jan 14, 2024",
//     Symbol: "TSLA",
//     Type: "SELL",
//     Quantity: 50,
//     Price: 240.3,
//     Total: 12015,
//     PnL: -180,
//     Bias: "Loss Aversion",
//     Reason: "Stop loss triggered"
//   }
// ];

export default function UploadTrades() {
  const [trades, setTrades] = useState([]);
  const [showManualForm, setShowManualForm] = useState(false);

  const fetchTrades = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/trades/get");
      const data = await res.json();
      setTrades(data.reverse()); // latest first
    } catch (err) {
      console.error("Error fetching trades", err);
    }
  };

  useEffect(() => {
    fetchTrades();
  }, [trades]);

  const handleAddTrade = async (newTrade) => {
    await fetchTrades(); // Refresh the list from DB
  };

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        setTrades(results.data);
      }
    });
  };

  return (
    <div className="max-w-5xl mx-auto py-8">
      <h2 className="text-2xl font-bold mb-1">Upload Trades</h2>
      <div className="text-gray-500 mb-6">
        Import your trading data to start analyzing your psychological patterns
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-4">
        <button
          className={`px-4 py-2 border rounded-t-lg font-semibold ${
            !showManualForm
              ? "bg-white text-blue-700 border-b-0"
              : "bg-gray-100 text-gray-500"
          }`}
          onClick={() => setShowManualForm(false)}
        >
          <span className="mr-2">⏫</span> Upload CSV
        </button>
        <button
          className={`px-4 py-2 border rounded-t-lg font-semibold ${
            showManualForm
              ? "bg-white text-blue-700 border-b-0"
              : "bg-gray-100 text-gray-500"
          }`}
          onClick={() => setShowManualForm(true)}
        >
          + Manual Entry
        </button>
      </div>

      {/* Conditional Section */}
      {showManualForm ? (
        <AddTradeForm onAddTrade={handleAddTrade} />
      ) : (
        <div className="bg-white rounded-xl shadow p-6 mb-6 border">
          <div className="font-semibold text-lg mb-2 flex items-center gap-2">
            <span>📄</span> CSV File Upload
          </div>
          <div className="text-gray-500 mb-4 text-sm">
            Upload a CSV file with your trading data. Make sure it includes:
            Date, Symbol, Type, Quantity, Price, Reason (optional)
          </div>
          <label
            htmlFor="csv-upload"
            className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg h-40 cursor-pointer hover:border-blue-400 transition mb-4"
          >
            <span className="text-4xl text-gray-400 mb-2">⏫</span>
            <span className="font-semibold text-gray-700">
              Drop your CSV file here
            </span>
            <span className="text-gray-400 text-sm">
              or click to browse and select a file
            </span>
            <input
              id="csv-upload"
              type="file"
              accept=".csv"
              className="hidden"
              onChange={handleFile}
            />
          </label>
          <button
            className="px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold"
            onClick={() => document.getElementById("csv-upload").click()}
          >
            Choose File
          </button>
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mt-4 text-yellow-800 text-sm flex items-center gap-2">
            <span className="text-xl">⚠️</span>
            <div>
              <span className="font-semibold">CSV Format Requirements</span>
              <div>
                Your CSV should include these columns:{" "}
                <b>Date, Symbol, Type (Buy/Sell), Quantity, Price, Reason (optional)</b>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Recent Trades Table */}
      <div className="bg-white rounded-xl shadow p-6 border">
        <div className="font-semibold text-lg mb-2">Recent Trades</div>
        <div className="text-gray-500 mb-4 text-sm">
          Preview of your uploaded trading data
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-4 py-2 text-left">Date</th>
                <th className="px-4 py-2 text-left">Symbol</th>
                <th className="px-4 py-2 text-left">Type</th>
                <th className="px-4 py-2 text-left">Quantity</th>
                <th className="px-4 py-2 text-left">Price</th>
                <th className="px-4 py-2 text-left">Total</th>
                <th className="px-4 py-2 text-left">P&L</th>
                <th className="px-4 py-2 text-left">Bias</th>
                <th className="px-4 py-2 text-left">Reason</th>
              </tr>
            </thead>
            <tbody>
              {trades.map((row, i) => (
                <tr key={i} className="border-b last:border-b-0">
                  <td className="px-4 py-2">{row.date}</td>
                  <td className="px-4 py-2 font-bold">{row.symbol}</td>
                  <td className="px-4 py-2">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        row.type === "Buy"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {row.type}
                    </span>
                  </td>
                  <td className="px-4 py-2">{row.quantity}</td>
                  <td className="px-4 py-2">
                    ${Number(row.price).toFixed(2)}
                  </td>
                  <td className="px-4 py-2 font-semibold">
                    $
                    {Number(row.total).toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2
                    })}
                  </td>
                  <td className="px-4 py-2">
                    <span
                      className={`flex items-center gap-1 font-semibold ${
                        row.pnl >= 0 ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      {row.pnl >= 0 ? "📈" : "📉"} $
                      {Math.abs(row.pnl).toFixed(2)}
                    </span>
                  </td>
                  <td className="px-4 py-2">
                    {row.bias && (
                      <span className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                        {row.bias}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-2">{row.reason}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
