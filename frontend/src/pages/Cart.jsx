import { useEffect, useState } from 'react'
import { api } from '../api'

export default function Cart(){
  const [cart, setCart] = useState(null)

  const load = () => api.getCart().then(setCart).catch(e=> alert(e.message))

  useEffect(()=>{ load() }, [])

  const setQty = async (item_id, quantity) => {
    await api.updateQty(item_id, quantity)
    load()
  }

  if (!localStorage.getItem('access')) return <p>Please login to view your cart.</p>
  if (!cart) return <p>Loading...</p>

  return (
    <>
      <h2>Your Cart</h2>
      {cart.items.length === 0 ? <p>Cart is empty.</p> :
        <div className="cart">
          {cart.items.map(it => (
            <div key={it.id} className="cart-item">
              <span>{it.product.title}</span>
              <span>₹{Number(it.product.price).toFixed(2)}</span>
              <input type="number" min="0" value={it.quantity}
                onChange={e=> setQty(it.id, Number(e.target.value))}/>
              <span>₹{(Number(it.product.price)*it.quantity).toFixed(2)}</span>
            </div>
          ))}
          <h3>Total: ₹{Number(cart.total).toFixed(2)}</h3>
          <button onClick={() => api.clearCart().then(load)}>Clear Cart</button>
        </div>
      }
    </>
  )
}
