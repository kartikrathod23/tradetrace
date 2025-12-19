import React from "react";

export default function StatCard({ title, value, subtitle, icon, change, changeLabel }) {
  return (
    <div className="bg-white rounded-xl shadow p-6 flex flex-col gap-2 min-w-[200px]">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-gray-500 text-sm">{title}</div>
          <div className="text-2xl font-bold">{value}</div>
        </div>
        <div className="bg-blue-50 p-2 rounded-full text-blue-600 text-xl">{icon}</div>
      </div>
      <div className="text-gray-400 text-xs">{subtitle}</div>
      <div className="flex items-center gap-1 mt-1">
        <span className={`text-xs font-semibold ${change > 0 ? "text-green-600" : "text-red-600"}`}>
          {change > 0 ? "+" : ""}
          {change}%
        </span>
        <span className="text-xs text-gray-400">{changeLabel}</span>
      </div>
    </div>
  );
}