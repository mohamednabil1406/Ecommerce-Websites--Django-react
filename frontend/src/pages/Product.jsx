import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { api } from '../api'
import ProductCard from '../components/productCard'

export default function Products(){
  const [data, setData] = useState({ results: [] })
  const [loading, setLoading] = useState(true)
  const [params] = useSearchParams()
  const q = params.get('q') || ''
  const page = Number(params.get('page') || 1)

  useEffect(()=>{
    let mounted = true
    setLoading(true)
    api.listProducts(q, page).then(d => { if(mounted) setData(d)}).finally(()=> setLoading(false))
    return ()=> mounted=false
  }, [q, page])

  const add = async (id) => {
    try { await api.addToCart(id, 1); alert('Added to cart') }
    catch(e){ alert(e.message) }
  }

  if (loading) return <p>Loading...</p>

  return (
    <>
      <h2>{q ? `Search: "${q}"` : 'All Products'}</h2>
      <div className="grid">
        {data.results.map(p => <ProductCard key={p.id} p={p} onAdd={add} />)}
      </div>
    </>
  )
}
