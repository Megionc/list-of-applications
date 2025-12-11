import React from 'react'
import { RequestForm } from '../features/request-form/ui/RequestForm'
import { useRequestStore } from '../entities/request/store'
import { uid } from '../shared/lib/uuid'
import { useNavigate } from 'react-router-dom'

const RequestNewPage = () => {
  const add = useRequestStore(s => s.addRequest)
  const navigate = useNavigate()

  return (
    <div>
      <h2>Create request</h2>
      <RequestForm onSubmit={(data) => {
        add({
          id: uid('r_'),
          ...data,
          createdAt: new Date().toISOString(),
        })
        navigate('/requests')
      }} />
    </div>
  )
}

export default RequestNewPage
