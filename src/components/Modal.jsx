import React from 'react'

export default function Modal({ children, title, onClose }) {
  // Prevent body scroll when modal is open
  React.useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = 'auto'
    }
  }, [])

  // Handle escape key to close modal
  React.useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [onClose])

  return (
    <div className="cm-modal-overlay" onMouseDown={onClose}>
      <div className="cm-modal" onMouseDown={(e) => e.stopPropagation()} role="dialog" aria-modal="true" tabIndex="-1">
        <div className="cm-modal-header">
          <h3>{title}</h3>
          <button className="cm-close" onClick={onClose} aria-label="Close">×</button>
        </div>
        <div className="cm-modal-body">{children}</div>
      </div>
    </div>
  )
}
