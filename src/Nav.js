import React from 'react'
import { Link } from 'react-router-dom'

const Nav = () => {
  return (
    <div>
        <ol>
           <Link to='/'><li>Home</li></Link> 
           <Link to='/cart'><li>Cart</li></Link> 
            <Link to='/product'><li>Product</li></Link> 
        </ol>
    </div>
  )
}

export default Nav