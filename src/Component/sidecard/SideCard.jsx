import './Side.css'
import { Trash2 } from 'lucide-react'

export default function SideCard({ onClose, cart = [], setCart }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const increment = (id) => {
    setCart(cart.map(item =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    ));
  };

  const decrement = (id) => {
    setCart(cart.map(item =>
      item.id === id && item.quantity > 0
        ? { ...item, quantity: item.quantity - 1 }
        : item
    ));
  };

  const remove = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  return (
    <div className="cart-content">
      <button className="close-btn" onClick={onClose}>✕</button>
      <h1>YOUR CART</h1>

      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        cart.map(item => (
          <div key={item.id} className="flex justify-between items-center py-2 border-b gap-4">
            <span className="flex-1">{item.name}</span>

            <div className="flex items-center gap-2">
              <button onClick={() => decrement(item.id)}>−</button>
              <span>{item.quantity}</span>
              <button onClick={() => increment(item.id)}>+</button>
              <img src={item.front} alt={item.name} className="w-12 h-12 object-cover rounded" />
            </div>

            <span>${item.price * item.quantity}</span>

            <Trash2
              size={18}
              className="cursor-pointer text-red-500 hover:text-red-700"
              onClick={() => remove(item.id)}
            />
          </div>
        ))
      )}

      <h5>Total: ${total}</h5>
      <button>Buy</button>
    </div>
  )
}