import React from 'react'
import Navbar from './components/navbar/Navbar'
import Hero from './components/hero/Hero'
import Gallery from './components/gallery/Gallery'
import imageData from "./assets/DummyData";
import Footer from "./components/footer/Footer"


function App() {

  return (
  <>
  <Navbar />
  <Hero />
  <Gallery images = {imageData}/>
  <Footer />
  </>
  )
}

export default App
