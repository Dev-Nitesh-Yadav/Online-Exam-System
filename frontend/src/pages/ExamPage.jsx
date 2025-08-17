import React, { useEffect, useMemo, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { db } from '../services/firebase'
import { doc, getDoc, addDoc, collection, serverTimestamp } from 'firebase/firestore'
import Timer from '../components/Timer'
import QuestionCard from '../components/QuestionCard'
import { useAuth } from '../services/auth'

export default function ExamPage(){
  const { id } = useParams()
  const [exam, setExam] = useState(null)
  const [answers, setAnswers] = useState([])
  const [loading, setLoading] = useState(true)
  const nav = useNavigate()
  const { user } = useAuth()

  useEffect(()=>{
    (async ()=>{
      const snap = await getDoc(doc(db,'exams', id))
      if(snap.exists()){
        const data = snap.data()
        setExam({id: snap.id, ...data})
        setAnswers(Array(data.questions.length).fill(null))
      }
      setLoading(false)
    })()
  },[id])

  const score = useMemo(()=>{
    if(!exam) return 0
    return exam.questions.reduce((acc,q,idx)=> acc + (answers[idx]===q.answerIndex ? 1 : 0), 0)
  },[answers, exam])

  const submit = async () => {
    if(!exam) return
    await addDoc(collection(db,'results'), {
      userId: user.uid,
      examId: exam.id,
      score,
      startedAt: serverTimestamp(),
      submittedAt: serverTimestamp(),
      answers
    })
    alert(`Submitted! Your score is ${score}/${exam.questions.length}`)
    nav('/results')
  }

  if(loading) return <div>Loading...</div>
  if(!exam) return <div>Exam not found</div>
  return (
    <div>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <h3>{exam.title}</h3>
        <Timer minutes={exam.durationMinutes} onTimeUp={submit} />
      </div>
      {exam.questions.map((q, idx)=>(
        <QuestionCard
          key={idx}
          index={idx}
          question={q}
          selected={answers[idx]}
          onSelect={(choice)=>{
            const copy = answers.slice()
            copy[idx] = choice
            setAnswers(copy)
          }}
        />
      ))}
      <button onClick={submit} style={{marginTop:16}}>Submit</button>
    </div>
  )
}
