import React from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from './app/providers/Router'
import './index.css'

function App() {
  return (
    <div className="app-root">
      <RouterProvider />
    </div>
  )
}

createRoot(document.getElementById('root')!).render(<App />)
