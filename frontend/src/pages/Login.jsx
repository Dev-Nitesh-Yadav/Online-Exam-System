import React, { useState } from 'react'
import { useAuth } from '../services/auth'
import { useNavigate } from 'react-router-dom'

export default function Login(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [mode, setMode] = useState('login')
  const { signIn, signUp } = useAuth()
  const nav = useNavigate()
  const [error, setError] = useState('')

  const handle = async (e) => {
    e.preventDefault()
    setError('')
    try{
      if(mode==='login') await signIn(email,password)
      else await signUp(email,password)
      nav('/')
    }catch(err){
      setError(err.message)
    }
  }
  return (
    <div style={{maxWidth:420, margin:'40px auto'}}>
      <h3>{mode==='login' ? 'Sign In' : 'Create Account'}</h3>
      <form onSubmit={handle}>
        <div style={{display:'flex',flexDirection:'column',gap:8}}>
          <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required />
          <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} required />
          <button type="submit">{mode==='login' ? 'Sign In' : 'Sign Up'}</button>
        </div>
      </form>
      <button style={{marginTop:8}} onClick={()=>setMode(mode==='login' ? 'signup' : 'login')}>
        {mode==='login' ? 'New here? Create account' : 'Have an account? Sign in'}
      </button>
      {error && <p style={{color:'crimson'}}>{error}</p>}
    </div>
  )
}
