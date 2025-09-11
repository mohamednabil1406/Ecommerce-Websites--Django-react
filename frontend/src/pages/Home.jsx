import { Link } from 'react-router-dom'

export default function Home(){
  return (
    <section className="hero">
      <h1>Welcome to ShopLite Electronics</h1>
      <p>All electronis products are available</p>
      <Link to="/products" className="cta">Start Shopping</Link>
    </section>
  )
}
