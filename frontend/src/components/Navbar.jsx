import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'

export default function Navbar(){
  const [search, setSearch] = useState('')
  const nav = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    nav(`/products?q=${encodeURIComponent(search)}`)
  }

  const loggedIn = !!localStorage.getItem('access')

  const logout = () => {
    localStorage.removeItem('access'); localStorage.removeItem('refresh')
    nav('/login')
  }

  return (
    <nav className="nav">
      <Link to="/" className="logo">Dmart Shopping</Link>
      <form onSubmit={handleSubmit} className="search">
        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search products..." />
      </form>
      <div className="links">
        <Link to="/products">All Products</Link>
        <Link to="/cart">Cart</Link>
        {loggedIn ? <button onClick={logout}>Logout</button> : <>
          <Link to="/login">Login</Link>
          <Link to="/signup">Signup</Link>
        </>}
      </div>
    </nav>
  )
}
