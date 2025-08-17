import React, { useEffect, useState } from 'react'
import { db } from '../services/firebase'
import { collection, getDocs, query, where, orderBy } from 'firebase/firestore'
import { useAuth } from '../services/auth'

export default function Results(){
  const { user } = useAuth()
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  useEffect(()=>{
    (async ()=>{
      const q = query(collection(db,'results'), where('userId','==',user.uid), orderBy('submittedAt','desc'))
      const snap = await getDocs(q)
      setItems(snap.docs.map(d=>({id:d.id, ...d.data()})))
      setLoading(false)
    })()
  },[user.uid])
  if(loading) return <div>Loading...</div>
  if(items.length===0) return <div>No results yet.</div>
  return (
    <div>
      <h3>My Results</h3>
      <ul>
        {items.map(r => (
          <li key={r.id} style={{margin:'10px 0'}}>
            <div><strong>Exam:</strong> {r.examId} — <strong>Score:</strong> {r.score}</div>
            <div style={{opacity:.7}}>{r.submittedAt?.toDate?.().toLocaleString?.() || ''}</div>
          </li>
        ))}
      </ul>
    </div>
  )
}
