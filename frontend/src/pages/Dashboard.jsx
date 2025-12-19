import React, { useEffect, useState } from "react";
import StatCard from "../components/StatCard";
import BiasDistributionChart from "../components/BiasDistributionChart";
import WeeklyPLChart from "../components/WeeklyPLChart";
import RecentActivity from "../components/RecentActivity";
import QuickActions from "../components/QuickActions";
import decodeToken from "../utils/decodeToken";

function Dashboard() {
  const [stats, setStats] = useState(null);
  const [userName, setUserName] = useState("Trader");

  useEffect(() => {

    const token = localStorage.getItem("token");
  if (token) {
    const decoded = decodeToken(token);
    const userId = decoded?.id || decoded?._id;

    if (userId) {
      fetch(`http://localhost:5000/api/user/me?userId=${userId}`)
        .then(res => res.json())
        .then(data => {
          if (data.name) setUserName(data.name);
          else if (data.email) setUserName(data.email.split("@")[0]);
        })
        .catch(err => console.error("Error fetching user", err));
    }
  }

    const fetchStats = async () => {
      const res = await fetch("http://localhost:5000/api/trades/stats");
      const data = await res.json();
      setStats(data);
    };

    fetchStats();
  }, []);

  if (!stats) return <div className="p-8">Loading...</div>;

  const tradeChange = stats.tradesLastWeek
    ? (((stats.tradesThisWeek - stats.tradesLastWeek) / stats.tradesLastWeek) * 100).toFixed(1)
    : 0;

  const plChange = stats.lastWeekPL
    ? (((stats.weeklyPL - stats.lastWeekPL) / stats.lastWeekPL) * 100).toFixed(1)
    : 0;

  const biasChange = stats.biasCountLastMonth
    ? (((stats.biasesCount - stats.biasCountLastMonth) / stats.biasCountLastMonth) * 100).toFixed(1)
    : 0;

  return (
    <div className="flex bg-gray-50 min-h-screen">
      <main className="flex-1 p-8 overflow-y-auto">
        <h1 className="text-2xl font-bold mb-1">Welcome back, {userName}!</h1>
        <div className="text-gray-500 mb-6">Here's an overview of your trading psychology and performance.</div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Trades This Week"
            value={stats.tradesThisWeek}
            subtitle={`${stats.tradesThisWeek - stats.tradesLastWeek} more than last week`}
            icon="📈"
            change={tradeChange}
            changeLabel="vs last week"
          />
          <StatCard
            title="Weekly P&L"
            value={`$${stats.weeklyPL.toFixed(2)}`}
            subtitle="Total profit/loss"
            icon="💲"
            change={plChange}
            changeLabel="vs last week"
          />
          <StatCard
            title="Biases Detected"
            value={stats.biasesCount}
            subtitle="Active patterns found"
            icon="⚠️"
            change={biasChange}
            changeLabel="reduction this month"
          />
          <StatCard
            title="Mistakes Avoided"
            value="--"
            subtitle="Feature not tracked yet"
            icon="✅"
            change={0}
            changeLabel=""
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <BiasDistributionChart />
          <WeeklyPLChart />
        </div>

        <div className=" mb-8">
          <RecentActivity />
        </div>

        <QuickActions />
      </main>
    </div>
  );
}

export default Dashboard;
