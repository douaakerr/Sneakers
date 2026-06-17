import { useState } from "react";
import "./Navbar.css";
import logo from "../assets/logo.png";
import { ShoppingCart } from "lucide-react";
import SideCard from "./sidecard/SideCard";

export default function Navbar({ cart, setCart }) {
  const [showCart, setShowCart] = useState(false);

  return (
     <>
      <nav className="navbar">
        <img src={logo} alt="Logo" />
        <ShoppingCart onClick={() => setShowCart(!showCart)} />
      </nav>
      {showCart && <SideCard onClose={() => setShowCart(false)} cart={cart} setCart={setCart} />}
    </>
  );
}
  //wch lzm ndir dka ?
  //i have to do the data
  //2 I have to do the data and entere it 
  //?????

