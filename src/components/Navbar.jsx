import React from 'react'

const Navbar = ({ count }) => {
  return (
    <nav className="navbar">
      <div className="nav-logo">
        <div className="logo-icon">🛍</div>
        Product Explorer
      </div>
      <div className="nav-right">
        <span className="nav-count">{count > 0 ? `${count} products` : 'Loading...'}</span>
        <span className="nav-badge">Live API</span>
      </div>
    </nav>
  )
}

export default Navbar