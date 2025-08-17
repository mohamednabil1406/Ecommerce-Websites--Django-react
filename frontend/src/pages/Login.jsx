import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../api'

export default function Login(){
  const [username, setU] = useState('')
  const [password, setP] = useState('')
  const nav = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    try { await api.login(username, password); nav('/') }
    catch(e){ alert(e.message) }
  }

  return (
    <form className="auth" onSubmit={submit}>
      <h2>Login</h2>
      <input value={username} onChange={e=>setU(e.target.value)} placeholder="Username" />
      <input type="password" value={password} onChange={e=>setP(e.target.value)} placeholder="Password" />
      <button type="submit">Login</button>
    </form>
  )
}
