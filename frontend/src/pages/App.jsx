import React from 'react'
import { Outlet, Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../services/auth'

export default function App() {
  const { user, signOut } = useAuth()
  const nav = useNavigate()
  return (
    <div style={{fontFamily:'system-ui, sans-serif'}}>
      <header style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'12px 16px',borderBottom:'1px solid #eee'}}>
        <Link to="/" style={{textDecoration:'none'}}><h2>Online Exam System</h2></Link>
        <nav>
          {user ? (
            <>
              <span style={{marginRight:12}}>Hi, {user.email}</span>
              <Link to="/results" style={{marginRight:12}}>My Results</Link>
              <button onClick={async()=>{await signOut(); nav('/login')}}>Sign Out</button>
            </>
          ) : <Link to="/login">Login</Link>}
        </nav>
      </header>
      <main style={{padding:16}}>
        <Outlet />
      </main>
    </div>
  )
}
