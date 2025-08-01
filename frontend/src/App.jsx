import './App.css'
import Products from './Components/product'
import Home from './Components/Home'
import { Route, Routes } from 'react-router-dom'
import ProductDetails from './Components/ProductDetails'
import Header from './Components/Header'
import Footer from './Components/Footer'
import PageNotFound from './Components/PageNotFound'
import AboutUs from './Components/AboutUs'
import Reservation from './Components/Reservation'
import Contact from './Components/Contact'
import Cart from './Components/Cart'
import Checkout from './Components/Checkout'
import Orders from './Components/Orders'
import { CartProvider } from './context/CartContext'

function App() {

  return (
    <CartProvider>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Products />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/reservation" element={<Reservation />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="*" element={<PageNotFound />} />
      </Routes>
      <Footer />
    </CartProvider>
  )
}

export default App;
