import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import ApplyJob from './pages/ApplyJob'
import Home from './pages/Home'
import Applications from './pages/Applications'

const App = () => {
  return (
    <Routes>
      {/* Default Home route */}
      <Route path="/" element={<Home />} />

      {/* Redirect old /job-list to home */}
      <Route path="/job-list" element={<Navigate to="/" replace />} />

      <Route path="/apply-job/:id" element={<ApplyJob />} />
      <Route path="/applications" element={<Applications />} />

      {/* Fallback for any unknown route */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
