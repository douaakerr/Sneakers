import { useState } from 'react'
import Navbar from './Component/Navbar.jsx'
import Shop from './Component/typeofsneaker/Shop.jsx'
import './App.css'

export default function App() {
  const [cart, setCart] = useState([]);

  const Cartadd = (shoe) => {
    const existingItem = cart.find(item => item.id === shoe.id);
    if (existingItem) {
      alert("This item is already in your cart!");
    } else {
      setCart([...cart, { ...shoe, quantity: 1 }]);
    }
  };

  return (
    <>
      <Navbar cart={cart} setCart={setCart} />
      <div className="content">
        <h1>Sneakers</h1>
        <p>Welcome to our sneaker store!</p>
      </div>
      <div className="typesneak">
        <Shop cart={cart} setCart={setCart} Cartadd={Cartadd} />
      </div>
    </>
  )
}