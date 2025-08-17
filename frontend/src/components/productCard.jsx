import { Link } from 'react-router-dom'
import './ProductCard.css'

export default function ProductCard({ p, onAdd }){
  return (
    <div className="card">
      <Link to={`/products/${p.id}`}>
        <img src={p.image || 'https://via.placeholder.com/400x300?text=No+Image'} alt={p.title} />
      </Link>
      <div className="card-body">
        <h3 className="title">{p.title}</h3>
        <p className="price">₹{Number(p.price).toFixed(2)}</p>
        <button onClick={()=>onAdd(p.id)}>Add to Cart</button>
      </div>
    </div>
  )
}
