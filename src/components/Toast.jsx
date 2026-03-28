import React from 'react'

const Toast = ({ show, msg }) => {
  return (
    <div className={`toast ${show ? 'show' : ''}`}>
      <span className="toast-dot" />
      <span>{msg}</span>
    </div>
  )
}

export default Toast