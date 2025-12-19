import React from 'react'
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="w-[100vw] flex items-center justify-between px-16 py-4 bg-white shadow-sm sticky top-0 z-50">
      <div className="flex items-center space-x-2">
        {/* <img src="/logo.png" alt="Logo" className="h-6 w-6" /> */}
        <span className="text-3xl text-blue-600 font-bold">⚙️</span>
        <span className="text-2xl font-bold text-blue-800">TradeTrace</span>
      </div>
      <div className="hidden md:flex space-x-8 text-gray-700 font-medium">
        <Link to={'/'} className="hover:text-blue-600">Home</Link>
        <Link to={'/features'} className="hover:text-blue-600">Features</Link>
        <Link to={'/about'} className="hover:text-blue-600">About</Link> 
        <Link to={'/login'} className="font-bold text-black">Login</Link>
        <Link to={'/signup'} className="bg-blue-600 text-white px-4 py-1.5 rounded-lg hover:bg-blue-700">Sign Up</Link> 
        {/* <a href="#" className="hover:text-blue-600">Features</a>
        <a href="#" className="hover:text-blue-600">About</a>
        <a href="#" className="font-bold text-black">Login</a> */}
        {/* <button className="bg-blue-600 text-white px-4 py-1.5 rounded-lg">Sign Up</button> */}
      </div>
    </nav>
  )
}

export default Navbar