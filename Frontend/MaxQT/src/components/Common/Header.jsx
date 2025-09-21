import React from 'react'
import Topbar from '../Layout/Topbar'
import Navbar from './Navbar'
// import CartDrawer from '../Layout/CartDrawer'

const Header = () => {
  return (
    <header >
        {/* Topbar */}
        <Topbar/>
        {/* Header */}
        <Navbar/>
        {/* Cart Drawer */}
        {/* <CartDrawer/> */}
     </header>
    
  )
}

export default Header