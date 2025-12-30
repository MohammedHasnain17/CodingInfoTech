import React from 'react'
import Navbar from "./Components/Navbar.jsx"
import Footer from "./Components/Footer.jsx"
import Home from "./Pages/Home.jsx"
import About from "./Pages/About.jsx"
import Services from "./Pages/Services.jsx"
import Blog from "./Pages/Blog.jsx"
import Contact from "./Pages/Contact.jsx"
import {BrowserRouter, Routes,Route  } from 'react-router-dom'


export default function App() {
  return (
    <BrowserRouter>
    <Navbar/>

    <Routes>
      <Route path = "/" element={<Home/>}/>
      <Route path = "/About" element={<About/>}/>
      <Route path = "/Services" element={<Services/>}/>
      <Route path = "/Blog" element={<Blog/>}/>
      <Route path = "/Contact" element={<Contact/>}/>
    </Routes>
    <Footer/>
    </BrowserRouter>
  )
}
