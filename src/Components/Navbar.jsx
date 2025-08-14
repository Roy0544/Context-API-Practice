import React from 'react'
import { NavLink } from 'react-router-dom'


function Navbar() {
  return (
    <div>
        <header className="bg-white shadow p-4 flex justify-between">
        <h1 className="text-2xl font-bold">My Shop</h1>
         <nav className="space-x-6 text-gray-600 text-sm">
            <NavLink to='/' className="hover:text-blue-600">Home</NavLink>
            <NavLink to='/cart' className="hover:text-blue-600">Cart</NavLink>
            <NavLink to='/About' className="hover:text-blue-600">About</NavLink>
            <NavLink to='/Contact' className="hover:text-blue-600">Contact</NavLink>
          </nav>
        <button className="relative">
          🛒
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-sm rounded-full h-5 w-5 flex items-center justify-center">
            0
          </span>
        </button>
      </header>
    </div>
  )
}

export default Navbar
