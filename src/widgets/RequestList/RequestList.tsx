import React from 'react'
import { Link } from 'react-router-dom'

export const RequestList = ({items}) => {
  if (items.length === 0) return <div>No data</div>

  return (
    <ul style={{listStyle: 'none', padding: 0}}>
      {items.map(r => (
        <li key={r.id} style={{padding: 12, borderBottom: '1px solid #eee'}}>
          <Link to={`/requests/${r.id}`} style={{textDecoration: 'none'}}>
            <div style={{fontWeight: 600}}>{r.title}</div>
            <div style={{fontSize: 12, color: '#666'}}>{new Date(r.createdAt).toLocaleString()}</div>
          </Link>
        </li>
      ))}
    </ul>
  )
}

export default RequestList
