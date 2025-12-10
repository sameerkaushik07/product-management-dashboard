import React from 'react'

export default function Modal({ children, title, onClose }) {
  console.log('Modal render', title)
  return (
    <div className="cm-modal-overlay" onMouseDown={onClose}>
      <div className="cm-modal" onMouseDown={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        <div className="cm-modal-header">
          <h3>{title}</h3>
          <button className="cm-close" onClick={onClose} aria-label="Close">×</button>
        </div>
        <div className="cm-modal-body">{children}</div>
      </div>
    </div>
  )
}
