import React, { useEffect, useState } from 'react'

export default function Timer({ minutes, onTimeUp }){
  const [secondsLeft, setSecondsLeft] = useState(minutes * 60)
  useEffect(()=>{
    setSecondsLeft(minutes * 60)
  },[minutes])
  useEffect(()=>{
    if(secondsLeft <= 0){
      onTimeUp?.()
      return
    }
    const id = setTimeout(()=> setSecondsLeft(s => s - 1), 1000)
    return ()=> clearTimeout(id)
  },[secondsLeft, onTimeUp])
  const m = Math.floor(secondsLeft / 60)
  const s = (secondsLeft % 60).toString().padStart(2, '0')
  return <div style={{padding:'6px 10px', border:'1px solid #ddd', borderRadius:8}}>Time: {m}:{s}</div>
}
