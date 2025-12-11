import React from 'react'
import { useRequestStore } from '../entities/request/store'
import RequestList from '../widgets/RequestList/RequestList'
import { Link } from 'react-router-dom'

const RequestsListPage = () => {
  const requests = useRequestStore(s => s.requests)

  return (
    <div>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12}}>
        <h2>Requests</h2>
        <Link to="/requests/new"><button>Create request</button></Link>
      </div>
      <RequestList items={requests} />
    </div>
  )
}

export default RequestsListPage
