import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      const data = await res.json();
      if (res.ok) {
        // alert("Login successful");
        localStorage.setItem("token", data.token); // optional
        navigate("/dashboard");
      } else {
        alert(data.message || "Login failed");
      }
    } catch (err) {
      console.error(err);
      alert("Error during login");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-100 to-blue-50">
      <div className="bg-white rounded-xl shadow-xl p-10 w-full max-w-md flex flex-col items-center">
        <div className="flex flex-col items-center mb-6">
          <div className="bg-blue-500 rounded-full p-2 mb-2">
            <svg width="32" height="32" fill="none" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10" fill="#fff" />
              <path d="M12 6v6l4 2" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold">TradeTrace</h1>
        </div>
        <h2 className="text-xl font-bold mb-1 text-center">Welcome Back</h2>
        <p className="text-gray-500 mb-6 text-center text-sm">Sign in to your account to continue analyzing your trades</p>
        <form className="w-full flex flex-col gap-4" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Enter your email" className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-200" />
          </div>
          <div className="relative">
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              name="password"
              type={showPassword ? "text" : "password"}
              value={form.password}
              onChange={handleChange}
              placeholder="Enter your password"
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-200"
            />
            <button type="button" className="absolute right-3 top-9 text-gray-400" onClick={() => setShowPassword((v) => !v)} tabIndex={-1}>
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
                <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z" stroke="#888" strokeWidth="2" />
                <circle cx="12" cy="12" r="3" stroke="#888" strokeWidth="2" />
              </svg>
            </button>
          </div>
          {/* <div className="flex items-center justify-between text-sm">
            <div>
              <input type="checkbox" id="remember" className="mr-2" />
              <label htmlFor="remember">Remember me</label>
            </div>
            <a href="#" className="text-blue-600 hover:underline">Forgot password?</a>
          </div> */}
          <button type="submit" className="bg-blue-600 text-white font-semibold py-2 rounded mt-2 hover:bg-blue-700 transition">Sign In</button>
        </form>
        <p className="text-sm text-gray-600 mt-4">
          Don't have an account?{" "}
          <Link to="/signup" className="text-blue-600 font-medium hover:underline">Sign up</Link>
        </p>
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-8 w-full text-sm">
          <div className="font-semibold mb-1">Demo Credentials</div>
          <div>Email: <span className="text-blue-700">demo@algomirror.com</span></div>
          <div>Password: <span className="text-blue-700">demo123</span></div>
        </div>
      </div>
    </div>
  );
}
