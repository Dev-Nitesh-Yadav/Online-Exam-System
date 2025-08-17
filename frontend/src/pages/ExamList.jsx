import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { db } from '../services/firebase'
import { collection, getDocs } from 'firebase/firestore'

export default function ExamList(){
  const [exams, setExams] = useState([])
  const [loading, setLoading] = useState(true)
  useEffect(()=>{
    (async ()=>{
      const snap = await getDocs(collection(db,'exams'))
      const list = snap.docs.map(d=>({id:d.id, ...d.data()}))
      setExams(list)
      setLoading(false)
    })()
  },[])
  if(loading) return <div>Loading exams...</div>
  if(exams.length===0) return <div>No exams yet. Ask admin to add some.</div>
  return (
    <div>
      <h3>Available Exams</h3>
      <ul>
        {exams.map(ex => (
          <li key={ex.id} style={{margin:'12px 0'}}>
            <div style={{fontWeight:600}}>{ex.title} ({ex.durationMinutes} min)</div>
            <div style={{opacity:.7}}>{ex.description}</div>
            <Link to={`/exam/${ex.id}`}>Start</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
