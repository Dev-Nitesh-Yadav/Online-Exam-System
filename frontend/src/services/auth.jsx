import React, { createContext, useContext, useEffect, useState } from 'react'
import { auth } from './firebase'
import { onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut as fbSignOut } from 'firebase/auth'

const Ctx = createContext()
export function AuthProvider({ children }){
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  useEffect(()=>{
    const unsub = onAuthStateChanged(auth, u=>{
      setUser(u)
      setLoading(false)
    })
    return ()=> unsub()
  },[])
  const value = {
    user, loading,
    signIn: (email,pass)=> signInWithEmailAndPassword(auth,email,pass),
    signUp: (email,pass)=> createUserWithEmailAndPassword(auth,email,pass),
    signOut: ()=> fbSignOut(auth)
  }
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}
export const useAuth = ()=> useContext(Ctx)
