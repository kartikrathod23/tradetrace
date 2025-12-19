import React from "react";
import {Link} from 'react-router-dom'

export default function QuickActions() {
  return (
    <div className="bg-white rounded-xl shadow p-6">
      <div className="font-semibold mb-4">Quick Actions</div>
      <div className="flex gap-4 justify-between">
        <Link to={'/dashboard/upload-trade'}>
          <div className="flex-1 bg-gray-100 rounded-lg p-4 cursor-pointer">
            <div className="font-semibold">Upload New Trades</div>
            <div className="text-sm text-gray-500">Add your latest trading data for analysis</div>
          </div>
        </Link>

        <Link to={'/dashboard/reports'}>
          <div className="flex-1 bg-gray-100 rounded-lg p-4 cursor-pointer">
            <div className="font-semibold">View Bias Report</div>
            <div className="text-sm text-gray-500">Get detailed insights into your patterns</div>
          </div>
        </Link>
        <div className=" bg-gray-100 rounded-lg p-4 cursor-pointer">
          <div className="font-semibold">Export Data</div>
          <div className="text-sm text-gray-500">Download your analysis for external use</div>
        </div>
      </div>
    </div>
  );
}