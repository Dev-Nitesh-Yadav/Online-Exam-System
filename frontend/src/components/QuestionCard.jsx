import React from 'react'

export default function QuestionCard({ index, question, selected, onSelect }){
  return (
    <div style={{border:'1px solid #eee', borderRadius:12, padding:12, margin:'12px 0'}}>
      <div style={{marginBottom:8}}><strong>Q{index+1}.</strong> {question.text}</div>
      <div>
        {question.options.map((opt, i)=>(
          <label key={i} style={{display:'block', margin:'6px 0', cursor:'pointer'}}>
            <input
              type="radio"
              name={`q_${index}`}
              checked={selected===i}
              onChange={()=> onSelect(i)}
            />{' '}{opt}
          </label>
        ))}
      </div>
    </div>
  )
}
