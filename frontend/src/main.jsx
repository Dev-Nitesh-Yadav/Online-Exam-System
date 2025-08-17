import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import App from './pages/App'
import Login from './pages/Login'
import ExamList from './pages/ExamList'
import ExamPage from './pages/ExamPage'
import Results from './pages/Results'
import { AuthProvider, useAuth } from './services/auth'

function PrivateRoute({ children }) {
  const { user, loading } = useAuth()
  if (loading) return <div style={{padding:20}}>Loading...</div>
  return user ? children : <Navigate to="/login" replace />
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<App />}>
            <Route index element={<PrivateRoute><ExamList /></PrivateRoute>} />
            <Route path="login" element={<Login />} />
            <Route path="exam/:id" element={<PrivateRoute><ExamPage /></PrivateRoute>} />
            <Route path="results" element={<PrivateRoute><Results /></PrivateRoute>} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  </React.StrictMode>
)
