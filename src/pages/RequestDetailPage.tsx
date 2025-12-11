import React, {useState} from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useRequestStore } from '../entities/request/store'
import { Modal } from '../shared/ui/Modal'
import { RequestForm } from '../features/request-form/ui/RequestForm'

const RequestDetailPage = () => {
  const { id } = useParams()
  const request = useRequestStore(s => id ? s.getById(id) : undefined)
  const deleteRequest = useRequestStore(s => s.deleteRequest)
  const update = useRequestStore(s => s.updateRequest)
  const navigate = useNavigate()

  const [openEdit, setOpenEdit] = useState(false)

  if (!request) return <div>Request not found</div>

  return (
    <div>
      <h2>{request.title}</h2>
      <div><strong>Category:</strong> {request.category}</div>
      <div><strong>Created:</strong> {new Date(request.createdAt).toLocaleString()}</div>
      <p>{request.description}</p>

      <button onClick={() => setOpenEdit(true)}>Edit</button>
      <button onClick={() => { deleteRequest(request.id); navigate('/requests') }}>Delete</button>

      <Modal open={openEdit} onClose={() => setOpenEdit(false)} title="Edit request">
        <RequestForm initial={request} onSubmit={(data) => {
          update(request.id, data)
          setOpenEdit(false)
        }} />
      </Modal>
    </div>
  )
}

export default RequestDetailPage
