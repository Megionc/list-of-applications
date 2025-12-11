import React from 'react'

export const Modal = ({open, onClose, title, children}) => {
  if (!open) return null
  return (
    <div style={{position: 'fixed', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <div onClick={onClose} style={{position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)'}} />
      <div style={{position: 'relative', background: '#fff', padding: 16, borderRadius: 8, width: 600, maxWidth: '95%'}}>
        {title && <h3>{title}</h3>}
        {children}
      </div>
    </div>
  )
}
