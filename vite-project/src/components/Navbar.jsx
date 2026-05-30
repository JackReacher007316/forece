import React from 'react'
import './Navbar.css'

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="nav-logo">
        <span className="logo-bracket">&lt;</span>ECE<span className="logo-slash">/</span><span className="logo-bracket">&gt;</span>
      </div>

      <ul className="nav-links">
        <li>Circuits</li>
        <li>Signals</li>
        <li>VLSI</li>
        <li>Comm Systems</li>
      </ul>
    </nav>
  )
}

export default Navbar