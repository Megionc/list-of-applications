import React from 'react'
import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom'
import RequestsListPage from '../../pages/RequestsListPage'
import RequestNewPage from '../../pages/RequestNewPage'
import RequestDetailPage from '../../pages/RequestDetailPage'

export function RouterProvider() {
  return (
    <BrowserRouter>
      <header style={{padding: 16, borderBottom: '1px solid #eee'}}>
        <nav style={{display: 'flex', gap: 12}}>
          <Link to="/requests">Requests</Link>
        </nav>
      </header>
      <main style={{padding: 16}}>
        <Routes>
          <Route path="/" element={<Navigate to="/requests" replace />} />
          <Route path="/requests" element={<RequestsListPage />} />
          <Route path="/requests/new" element={<RequestNewPage />} />
          <Route path="/requests/:id" element={<RequestDetailPage />} />
          <Route path="*" element={<div>404</div>} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default RouterProvider
