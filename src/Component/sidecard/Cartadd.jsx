import { useState } from 'react'
import data from '../..data/data'

export default function Cartadd() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);

    if (existingItem) {
      alert("This item is already in your cart!");
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  return (
    <>
      <h2>Products</h2>
      {data.map(product => (
        <div key={product.id}>
          <span>{product.name} - ${product.price}</span>
          <button onClick={() => addToCart(product)}>Add to Cart</button>
        </div>
      ))}

      <h2>Cart ({cart.length})</h2>
      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        data.map(item => (
          <div key={item.id}>
            {item.name} - ${item.price}
          </div>
        ))
      )}
    </>
  );
}