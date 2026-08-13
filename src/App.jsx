import heroImg from './assets/hero.png'
import './App.css'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Shop from './components/shop'
function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <Shop />
    </div>
  )
}

export default App
