import React from 'react'

export const Button = ({children, ...p}) => {
  return (
    <button {...p} style={{padding: '8px 12px', borderRadius: 6, border: '1px solid #ccc', background: '#fff'}}>
      {children}
    </button>
  )
}
