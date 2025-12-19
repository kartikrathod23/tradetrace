import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import decodeToken from "../utils/decodeToken"; // adjust path as needed

const navItems = [
  { name: "Dashboard", icon: "grid", path: "/dashboard" },
  { name: "Upload Trades", icon: "upload", path: "/dashboard/upload-trade" },
  { name: "Bias Reports", icon: "file", path: "/dashboard/reports" },
//   { name: "Insights", icon: "trending-up", path: "/dashboard/insights" },
//   { name: "Settings", icon: "settings", path: "/dashboard/settings" },
];

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate(); // hook for redirection
  const [userName, setUserName] = useState("Trader");
  const [email, setEmail] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      const decoded = decodeToken(token);
      const userId = decoded?.id || decoded?._id;

      if (userId) {
        fetch(`http://localhost:5000/api/user/me?userId=${userId}`)
          .then((res) => res.json())
          .then((data) => {
            if (data.fullName) setUserName(data.fullName);
            if (data.email) setEmail(data.email);
          })
          .catch((err) => console.error("Error fetching user", err));
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login"); // redirect to login page
  };

  return (
    <aside className="w-72 h-screen sticky top-0 bg-white border-r flex flex-col">
      <div className="flex items-center gap-2 px-8 py-6">
        <div className="bg-blue-100 rounded-full p-2">
          <span className="text-2xl text-blue-600 font-bold">⚙️</span>
        </div>
        <span className="text-2xl font-bold text-blue-900">TradeTrace</span>
      </div>

      <div className="px-8 py-4 flex flex-col items-start">
        <div className="bg-blue-100 rounded-full w-14 h-14 flex items-center justify-center text-2xl font-bold text-blue-700 mb-2">
          {userName?.[0] || "T"}
        </div>
        <div className="font-semibold text-lg">{userName}</div>
        <div className="text-gray-500 text-sm">{email}</div>
      </div>

      <nav className="flex-1 px-4">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-2 my-3 rounded-lg transition ${
                isActive
                  ? "bg-blue-50 text-blue-700 font-semibold"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <span>
                {item.icon === "grid" && <span>🔲</span>}
                {item.icon === "upload" && <span>⏫</span>}
                {item.icon === "file" && <span>📄</span>}
                {item.icon === "trending-up" && <span>📈</span>}
                {item.icon === "settings" && <span>⚙️</span>}
              </span>
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="px-8 py-4 mt-auto">
        <button
          className="flex items-center gap-2 text-gray-700 hover:text-blue-700"
          onClick={handleLogout}
        >
          <span>➡️</span> Logout
        </button>
      </div>
    </aside>
  );
}
