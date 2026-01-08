import React from 'react'
import NavbarComp from './navbar'
import { Route, Routes } from 'react-router'
import HomeComp from './home'
import AboutComp from './about'
import ContactsComp from './contacts'
import ProfilesComp from './profiles'
import ProductsComp from './products'

const RouterComp = () => {
  return (
    <>
    <NavbarComp/>
    <Routes>
      <Route path="/home" element=<HomeComp/> />
      <Route path="/about" element=<AboutComp/> />
      <Route path="/contacts" element=<ContactsComp/> />
      <Route path="/profiles" element=<ProfilesComp/> />
      <Route path="/products" element=<ProductsComp/> />
    </Routes>
    </>
    
  )
}

export default RouterComp