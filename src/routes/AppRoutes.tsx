import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { CartProvider } from '@/context/CartContext'
import { MainLayout } from '@/components/layout/MainLayout'
import { About } from '@/pages/About'
import { Cart } from '@/pages/Cart'
import { CheckoutCancel } from '@/pages/CheckoutCancel'
import { CheckoutSuccess } from '@/pages/CheckoutSuccess'
import { Contact } from '@/pages/Contact'
import { Customize } from '@/pages/Customize'
import { FAQ } from '@/pages/FAQ'
import { Home } from '@/pages/Home'
import { ProductDetail } from '@/pages/ProductDetail'
import { Shop } from '@/pages/Shop'

export function AppRoutes() {
  return (
    <BrowserRouter>
      <CartProvider>
        <Routes>
          <Route element={<MainLayout />}>
            <Route index element={<Home />} />
            <Route path="shop" element={<Shop />} />
            <Route path="shop/:slug" element={<ProductDetail />} />
            <Route path="customize/:slug" element={<Customize />} />
            <Route path="cart" element={<Cart />} />
            <Route path="checkout/success" element={<CheckoutSuccess />} />
            <Route path="checkout/cancel" element={<CheckoutCancel />} />
            <Route path="about" element={<About />} />
            <Route path="contact" element={<Contact />} />
            <Route path="faq" element={<FAQ />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </CartProvider>
    </BrowserRouter>
  )
}
