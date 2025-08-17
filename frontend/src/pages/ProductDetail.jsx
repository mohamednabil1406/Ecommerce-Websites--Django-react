import { useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { api } from '../api'

export default function ProductDetail(){
  const { id } = useParams()
  const [p, setP] = useState(null)
  useEffect(()=>{ api.productDetail(id).then(setP) }, [id])

  if (!p) return <p>Loading...</p>

  const add = async () => {
    try { await api.addToCart(p.id, 1); alert('Added to cart') }
    catch(e){ alert(e.message) }
  }

  return (
    <div className="detail">
      <img src={p.image || 'https://via.placeholder.com/600x400?text=No+Image'} />
      <div className="info">
        <h2>{p.title}</h2>
        <p className="brand">{p.brand}</p>
        <p className="price">₹{Number(p.price).toFixed(2)}</p>
        <p>{p.description}</p>
        <button onClick={add}>Add to Cart</button>
      </div>
    </div>
  )
}
