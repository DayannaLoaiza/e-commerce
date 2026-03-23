import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { CartProvider } from './context/CartContext'
import { NavBar } from './components/NavBar/NavBar'
import { Footer } from './components/Footer/Footer'
import { ItemListContainer } from './pages/Home/ItemListContainer'
import { ItemDetailContainer } from './pages/ProductDetail/ItemDetailContainer'
import { Checkout } from './pages/Checkout/Checkout'

export const App = () => {
  
  return (
    <BrowserRouter>
      <CartProvider>
        <NavBar />
        <Routes>
          <Route path="/" element={<ItemListContainer greeting="Bienvenido a nuestra tienda" />} />
          <Route path="/category/:categoryId" element={<ItemListContainer />} />
          <Route path="/item/:id" element={<ItemDetailContainer />} />
          <Route path="/cart" element={<Checkout />} />
        </Routes>
        <Footer />
      </CartProvider>
    </BrowserRouter>
  )
}
