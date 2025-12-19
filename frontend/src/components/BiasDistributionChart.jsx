import React, { useEffect, useState } from "react";
import { Doughnut } from "react-chartjs-2";
import { Chart, ArcElement, Tooltip, Legend } from "chart.js";
Chart.register(ArcElement, Tooltip, Legend);

export default function BiasDistributionChart() {
  const [biasData, setBiasData] = useState({});

  useEffect(() => {
    const fetchBiasData = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/trades/bias-distribution");
        const data = await res.json();
        setBiasData(data);
      } catch (err) {
        console.error("Failed to fetch bias data", err);
      }
    };

    fetchBiasData();
  }, []);

  const labels = Object.keys(biasData);
  const values = Object.values(biasData);

  const chartData = {
    labels,
    datasets: [
      {
        data: values,
        backgroundColor: [
          "#f87171", // red-400
          "#fbbf24", // yellow-400
          "#f59e42", // orange-400
          "#34d399", // green-400
          "#60a5fa", // blue-400
          "#9ca3af", // gray-400
          "#c084fc", // purple-400
          "#f472b6", // pink-400
        ],
        borderWidth: 2,
      },
    ],
  };

  return (
    <div className="bg-white rounded-xl shadow p-6 flex flex-col">
      <div className="font-semibold mb-4">Bias Distribution</div>
      <div className="flex justify-center">
        {labels.length ? (
          <div className="h-30%">
            <Doughnut data={chartData} />
          </div>
        ) : (
          <div className="text-gray-400 text-sm">Loading chart...</div>
        )}
      </div>
    </div>
  );
}
