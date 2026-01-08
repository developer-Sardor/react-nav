import React from 'react'
import { Link } from 'react-router'

const NavbarComp = () => {
  return (
    <div style={{
        display:"flex",
        justifyContent:"space-evenly",
        padding:"20px"
    }}>

        <Link to={"/home"}>
            <div>Home</div>
        </Link>
        <Link to={"/about"}>
            <div>About</div>
        </Link>        
        <Link to={"/contacts"}>
            <div>Contacts</div>
        </Link>
        <Link to={"/profiles"}>
            <div>Profiles</div>
        </Link>
        <Link to={"/products"}>
            <div>Products</div>
        </Link>
        
    </div>
  )
}

export default NavbarComp