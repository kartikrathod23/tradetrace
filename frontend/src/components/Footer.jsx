import React from 'react'

const Footer = () => {
  return (
    <footer className="w-[100vw] bg-white border-t py-6 px-8 text-center text-gray-600 text-sm">
      <p>© {new Date().getFullYear()} TradeTrace. All rights reserved.</p>
    </footer>
  )
}

export default Footer
