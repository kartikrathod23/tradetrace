import React, { useEffect, useState } from "react";

export default function RecentActivity() {
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    const fetchRecentTrades = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/trades/recent");
        const data = await res.json();
        setActivities(data);
      } catch (error) {
        console.error("Failed to fetch recent trades:", error);
      }
    };

    fetchRecentTrades();
  }, []);

  const formatRisk = (bias) => {
    if (!bias || bias === "Not Enough Data") {
      return { risk: "No Bias", color: "bg-gray-100 text-gray-700" };
    }

    if (bias === "Overtrading") {
      return { risk: "High Risk", color: "bg-red-100 text-red-700" };
    } else if (bias === "Loss Aversion") {
      return { risk: "Medium Risk", color: "bg-yellow-100 text-yellow-700" };
    } else {
      return { risk: "Improved", color: "bg-green-100 text-green-700" };
    }
  };

  return (
    <div className="w-[100%] bg-white rounded-xl shadow p-6">
      <div className="font-semibold mb-4">Recent Activity</div>
      <div className="flex flex-col gap-3">
        {activities.map((trade, i) => {
          const { risk, color } = formatRisk(trade.bias);
          return (
            <div
              key={i}
              className={`flex justify-between items-center rounded-lg px-4 py-3 ${color}`}
            >
              <div>
                <div className="font-medium">
                  {trade.bias && trade.bias !== "Not Enough Data"
                    ? `${trade.bias} Detected`
                    : "No Bias Detected"}
                </div>
                <div className="text-xs text-gray-500">
                  {trade.symbol || "Unknown"} - {new Date(trade.createdAt).toLocaleString()}
                </div>
              </div>
              <div className="font-semibold text-sm">{risk}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
