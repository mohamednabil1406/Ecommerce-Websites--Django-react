import { Link } from 'react-router-dom'

export default function Home(){
  return (
    <section className="hero">
      <h1>Welcome to ShopLite</h1>
      <p>Simple, fast and responsive e‑commerce.</p>
      <Link to="/products" className="cta">Start Shopping</Link>
    </section>
  )
}
