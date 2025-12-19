import React, { useEffect, useState } from "react";
import { Line } from "react-chartjs-2";
import { Chart, LineElement, PointElement, LinearScale, CategoryScale, Tooltip, Legend } from "chart.js";
Chart.register(LineElement, PointElement, LinearScale, CategoryScale, Tooltip, Legend);

export default function WeeklyPLChart() {
  const [weeklyPL, setWeeklyPL] = useState(null);

  useEffect(() => {
    const fetchWeeklyPL = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/trades/weekly-pl");
        const data = await res.json();
        setWeeklyPL(data);
      } catch (err) {
        console.error("Error fetching weekly P&L:", err);
      }
    };
    fetchWeeklyPL();
  }, []);

  const labels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  const chartData = {
    labels,
    datasets: [
      {
        label: "Actual P&L",
        data: weeklyPL ? weeklyPL.actual : [],
        borderColor: "#2563eb",
        backgroundColor: "#2563eb22",
        tension: 0.4,
        fill: false,
        pointRadius: 4,
      },
      // Optional: bias-free line if available
      // {
      //   label: "Bias-free P&L",
      //   data: weeklyPL ? weeklyPL.biasFree : [],
      //   borderColor: "#22c55e",
      //   backgroundColor: "#22c55e22",
      //   borderDash: [5, 5],
      //   tension: 0.4,
      //   fill: false,
      //   pointRadius: 4,
      // },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: true, position: "bottom" },
    },
    scales: {
      y: { beginAtZero: false },
    },
  };

  return (
    <div className="bg-white rounded-xl shadow p-6 flex flex-col">
      <div className="font-semibold mb-4">Weekly P&L Performance</div>
      {weeklyPL ? <Line data={chartData} options={options} /> : <div className="text-gray-400">Loading...</div>}
    </div>
  );
}
