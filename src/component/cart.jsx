import React from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'

const Cart = () => {
    const usevalue=useSelector((state)=>state.cart.items)
    console.log(usevalue)
  return (
     <Link to="/cart" style={{textDecoration:"none"}}>
   <div className="cart">   
    🛒 
    <span className="cart-count">{usevalue.length}</span>
    
  </div>
  </Link>

  )
}

export default Cart