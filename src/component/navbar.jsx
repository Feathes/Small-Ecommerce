import React from 'react'
import Cart from './cart'
import { Link, NavLink } from 'react-router-dom'

 const Navbar = () => {
  return (
    <div>
     <nav className="navbar">
  <div className="logo">MyStore</div>

  <ul className="nav-links">
    <li><NavLink to="/" className={({isActive})=>isActive?"Active":"NotActive"}>Home</NavLink></li>
    <li><NavLink to="/about" className={({isActive})=>isActive?"Active":"NotActive"}>About</NavLink></li>
    <li><NavLink to="/products" className={({isActive})=>isActive?"Active":"NotActive"}>Products</NavLink></li>
    <li><NavLink to="/contact" className={({isActive})=>isActive?"Active":"NotActive"}>Contact</NavLink></li>
  </ul>

  <Cart />
</nav>


</div>
  )
}

export default Navbar
