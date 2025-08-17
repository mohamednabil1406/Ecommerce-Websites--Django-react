import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../api'

export default function Signup(){
  const [form, setForm] = useState({ username:'', email:'', password:'' })
  const nav = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    try { await api.signup(form); alert('Account created. Please login.'); nav('/login') }
    catch(e){ alert(e.message) }
  }

  return (
    <form className="auth" onSubmit={submit}>
      <h2>Signup</h2>
      <input value={form.username} onChange={e=>setForm({...form, username:e.target.value})} placeholder="Username" />
      <input value={form.email} onChange={e=>setForm({...form, email:e.target.value})} placeholder="Email (optional)" />
      <input type="password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} placeholder="Password" />
      <button type="submit">Create Account</button>
    </form>
  )
}
