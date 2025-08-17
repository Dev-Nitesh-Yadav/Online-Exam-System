import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import morgan from 'morgan'
import { nanoid } from 'nanoid'
import fs from 'fs'
import path from 'path'

const app = express()
app.use(cors())
app.use(express.json())
app.use(morgan('dev'))

const PORT = process.env.PORT || 8000
const USE_FIRESTORE = String(process.env.USE_FIRESTORE).toLowerCase()==='true'

let firestore = null
if (USE_FIRESTORE) {
  const admin = await import('firebase-admin')
  if (!admin.apps.length) {
    admin.initializeApp({})
  }
  firestore = admin.getFirestore()
}

const DB_PATH = path.join(process.cwd(), 'data', 'db.json')
function ensureDb(){
  if(!fs.existsSync(DB_PATH)){
    fs.mkdirSync(path.dirname(DB_PATH), { recursive: true })
    fs.writeFileSync(DB_PATH, JSON.stringify({exams:[]}, null, 2))
  }
}
function readDb(){
  ensureDb()
  return JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'))
}
function writeDb(db){
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2))
}

app.get('/api/health', (req,res)=> res.json({ ok:true, mode: USE_FIRESTORE? 'firestore':'local' }))

// Exams CRUD
app.get('/api/exams', async (req,res)=>{
  if (USE_FIRESTORE){
    const snap = await firestore.collection('exams').get()
    return res.json(snap.docs.map(d=>({ id:d.id, ...d.data() })))
  }
  const db = readDb()
  res.json(db.exams)
})

app.post('/api/exams', async (req,res)=>{
  const payload = req.body
  if (!payload.title || !Array.isArray(payload.questions)) {
    return res.status(400).json({ error: 'Invalid exam payload' })
  }
  if (USE_FIRESTORE){
    const docRef = await firestore.collection('exams').add(payload)
    const snap = await docRef.get()
    return res.status(201).json({ id: snap.id, ...snap.data() })
  }
  const db = readDb()
  const exam = { id: nanoid(8), ...payload }
  db.exams.push(exam)
  writeDb(db)
  res.status(201).json(exam)
})

app.get('/api/exams/:id', async (req,res)=>{
  const { id } = req.params
  if (USE_FIRESTORE){
    const doc = await firestore.collection('exams').doc(id).get()
    if(!doc.exists) return res.status(404).json({error:'Not found'})
    return res.json({id: doc.id, ...doc.data()})
  }
  const db = readDb()
  const exam = db.exams.find(e=> e.id===id)
  if(!exam) return res.status(404).json({error:'Not found'})
  res.json(exam)
})

app.put('/api/exams/:id', async (req,res)=>{
  const { id } = req.params
  const updates = req.body
  if (USE_FIRESTORE){
    const ref = firestore.collection('exams').doc(id)
    await ref.update(updates)
    const snap = await ref.get()
    return res.json({ id: snap.id, ...snap.data() })
  }
  const db = readDb()
  const idx = db.exams.findIndex(e=> e.id===id)
  if(idx===-1) return res.status(404).json({error:'Not found'})
  db.exams[idx] = { ...db.exams[idx], ...updates }
  writeDb(db)
  res.json(db.exams[idx])
})

app.delete('/api/exams/:id', async (req,res)=>{
  const { id } = req.params
  if (USE_FIRESTORE){
    await firestore.collection('exams').doc(id).delete()
    return res.json({ ok:true })
  }
  const db = readDb()
  const before = db.exams.length
  db.exams = db.exams.filter(e=> e.id!==id)
  writeDb(db)
  res.json({ ok: before !== db.exams.length })
})

app.listen(PORT, ()=> {
  ensureDb()
  console.log('Server running at http://localhost:'+PORT)
})
