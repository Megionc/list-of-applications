import React from 'react'

export const Input = ({label, error, ...p}) => (
  <label style={{display: 'block', marginBottom: 8}}>
    {label && <div style={{marginBottom: 6}}>{label}</div>}
    <input {...p} style={{padding: 8, width: '100%', boxSizing: 'border-box'}} />
    {error && <div style={{color: 'red', marginTop: 6}}>{error}</div>}
  </label>
)
