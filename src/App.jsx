import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import ShopAll from './pages/ShopAll'
import CartDrawer from './components/CartDrawer'
import { CartProvider } from './context/CartContext'
import './index.css'

function App() {
  return (
    <CartProvider>
      <Router>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<ShopAll />} />
        </Routes>
        <Footer />
        <CartDrawer />
      </Router>
    </CartProvider>
  )
}

export default App
