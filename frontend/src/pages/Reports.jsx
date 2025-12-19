import React, { useEffect, useState } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
  Legend,
} from "chart.js";
Chart.register(LineElement, PointElement, LinearScale, CategoryScale, Tooltip, Legend);

const biasColors = {
  "Overtrading": "bg-red-100 text-red-700",
  "Loss Aversion": "bg-yellow-100 text-yellow-700",
  "Confirmation Bias": "bg-yellow-50 text-yellow-800",
  "Anchoring Bias": "bg-green-100 text-green-700",
  "Herd Mentality": "bg-yellow-50 text-yellow-800",
};

export default function Report() {
  const [trades, setTrades] = useState([]);
  const [biasStats, setBiasStats] = useState({
    totalBiases: 0,
    affectedTrades: 0,
    potentialLoss: 0,
    improvement: 0,
    biasCounts: {},
    biasDetails: [],
    biasTimeline: [],
  });

  useEffect(() => {
    fetch("http://localhost:5000/api/trades/get")
      .then((res) => res.json())
      .then((data) => {
        setTrades(data);
        processBiasData(data);
      });
  }, []);

  function processBiasData(trades) {
    // Calculate stats
    let biasCounts = {};
    let biasDetails = {};
    let affectedTrades = 0;
    let potentialLoss = 0;
    let improvement = -23; // Placeholder, calculate as needed

    trades.forEach((trade) => {
      if (trade.bias && trade.bias !== "Not Enough Data") {
        affectedTrades++;
        potentialLoss += Math.abs(trade.pnl || 0);
        biasCounts[trade.bias] = (biasCounts[trade.bias] || 0) + 1;
        if (!biasDetails[trade.bias]) biasDetails[trade.bias] = [];
        biasDetails[trade.bias].push(trade);
      }
    });

    // Timeline for chart (group by week or date)
    let biasTimeline = [];
    let dateMap = {};
    trades.forEach((trade) => {
      if (trade.bias && trade.bias !== "Not Enough Data" && trade.date) {
        let d = new Date(trade.date);
        let label = `${d.getFullYear()}-${(d.getMonth() + 1)
          .toString()
          .padStart(2, "0")}-${d.getDate().toString().padStart(2, "0")}`;
        dateMap[label] = (dateMap[label] || 0) + 1;
      }
    });
    biasTimeline = Object.entries(dateMap)
      .sort(([a], [b]) => new Date(a) - new Date(b))
      .map(([date, count]) => ({ date, count }));

    setBiasStats({
      totalBiases: Object.keys(biasCounts).length,
      affectedTrades,
      potentialLoss,
      improvement,
      biasCounts,
      biasDetails,
      biasTimeline,
    });
  }

  // Prepare chart data
  const chartData = {
    labels: biasStats.biasTimeline.map((b) => b.date),
    datasets: [
      {
        label: "Bias Occurrences",
        data: biasStats.biasTimeline.map((b) => b.count),
        borderColor: "#ef4444",
        backgroundColor: "#fee2e2",
        tension: 0.4,
        fill: false,
        pointRadius: 4,
      },
    ],
  };

  return (
    <div className="max-w-6xl mx-auto py-8">
      <h2 className="text-3xl font-bold mb-1">Bias Analysis Report</h2>
      <div className="text-gray-500 mb-6">
        Detailed analysis of psychological patterns affecting your trading performance
      </div>
      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-red-50 rounded-xl p-6 flex flex-col items-center">
          <div className="text-3xl mb-2">⚠️</div>
          <div className="text-gray-500 text-sm">Total Biases</div>
          <div className="text-2xl font-bold">{biasStats.totalBiases}</div>
        </div>
        <div className="bg-yellow-50 rounded-xl p-6 flex flex-col items-center">
          <div className="text-3xl mb-2">📊</div>
          <div className="text-gray-500 text-sm">Affected Trades</div>
          <div className="text-2xl font-bold">{biasStats.affectedTrades}</div>
        </div>
        <div className="bg-red-50 rounded-xl p-6 flex flex-col items-center">
          <div className="text-3xl mb-2">📉</div>
          <div className="text-gray-500 text-sm">Potential Loss</div>
          <div className="text-2xl font-bold text-red-600">${biasStats.potentialLoss.toLocaleString()}</div>
        </div>
        <div className="bg-green-50 rounded-xl p-6 flex flex-col items-center">
          <div className="text-3xl mb-2">🔄</div>
          <div className="text-gray-500 text-sm">Improvement</div>
          <div className="text-2xl font-bold text-green-600">{biasStats.improvement}%</div>
        </div>
      </div>
      {/* Bias Occurrences Over Time */}
      <div className="bg-white rounded-xl shadow p-6 mb-8">
        <div className="font-semibold text-lg mb-2">Bias Occurrences Over Time</div>
        <Line data={chartData} options={{
          responsive: true,
          plugins: { legend: { display: false } },
          scales: { y: { beginAtZero: true } }
        }} />
      </div>
      {/* Biases List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {Object.entries(biasStats.biasCounts).map(([bias, count]) => {
          const exampleTrade = biasStats.biasDetails[bias]?.[0];
          return (
            <div key={bias} className="bg-white rounded-xl shadow p-6 flex flex-col mb-4 border">
              <div className="flex items-center gap-2 mb-2">
                <span className={`text-xl font-bold ${biasColors[bias] || "bg-gray-100 text-gray-700"} px-2 py-1 rounded-full`}>
                  {bias}
                </span>
                <span className="ml-2 text-xs font-semibold text-red-500">
                  {count > 20 ? "HIGH RISK" : count > 10 ? "MEDIUM RISK" : "LOW RISK"}
                </span>
              </div>
              <div className="text-gray-600 mb-2">
                {/* You can customize these descriptions */}
                {bias === "Overtrading" && "You tend to make too many trades in a short period, often driven by excitement or fear of missing out."}
                {bias === "Loss Aversion" && "You hold losing positions too long while selling winning positions too quickly."}
                {bias === "Confirmation Bias" && "You seek information that confirms your existing beliefs about stocks while ignoring contradictory evidence."}
                {bias === "Anchoring Bias" && "You rely too heavily on the first piece of information encountered when making decisions."}
                {bias === "Herd Mentality" && "You follow the crowd and make investment decisions based on what others are doing rather than your own analysis."}
              </div>
              <div className="flex gap-8 mb-2">
                <div>
                  <div className="text-xs text-gray-400">Affected Trades</div>
                  <div className="font-bold">{count}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-400">Potential Loss</div>
                  <div className="font-bold text-red-600">
                    ${biasStats.biasDetails[bias]?.reduce((sum, t) => sum + Math.abs(t.pnl || 0), 0).toLocaleString()}
                  </div>
                </div>
              </div>
              {exampleTrade && (
                <div className="bg-blue-50 rounded p-3 mb-2 text-sm">
                  <span className="font-semibold">Example from your trades: </span>
                  {exampleTrade.symbol} - {exampleTrade.type} {exampleTrade.quantity} @ ${exampleTrade.price} on {exampleTrade.date}
                  {exampleTrade.reason && <> — {exampleTrade.reason}</>}
                </div>
              )}
              {/* Recommendation (static for now, can be dynamic) */}
              <div className="bg-green-50 rounded p-3 text-sm">
                <span className="font-semibold">Recommendation: </span>
                {bias === "Overtrading" && "Set a maximum number of daily trades. Wait at least 30 minutes between trades to avoid impulsive decisions."}
                {bias === "Loss Aversion" && "Use strict stop-losses and profit targets. Consider the 2:1 reward-to-risk ratio for each trade."}
                {bias === "Confirmation Bias" && "Actively seek opposing viewpoints. Set up alerts for both positive and negative news about your holdings."}
                {bias === "Anchoring Bias" && "Use multiple valuation methods. Focus on current fundamentals rather than historical price points."}
                {bias === "Herd Mentality" && "Develop and stick to your own investment criteria. Limit exposure to social media during trading hours."}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}