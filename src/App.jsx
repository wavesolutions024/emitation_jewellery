import { useCallback, useState } from 'react'
import './App.scss'
import Header from './components/header/Header'
import Home from './pages/home/Home'
import Footer from './components/footer/Footer'
import CartDrawer from './components/cart/CartDrawer'
import Collection from './pages/collection/Collection'
import ProductDetail from './pages/product-detail/ProductDetail'

function App() {
  const [cartItems, setCartItems] = useState([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [openCheckoutOnCartOpen, setOpenCheckoutOnCartOpen] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [selectedProduct, setSelectedProduct] = useState(null)
  const handleCartClose = useCallback(() => {
    setIsCartOpen(false)
    setOpenCheckoutOnCartOpen(false)
  }, [])
  const addItemToCart = useCallback((product, quantity = 1) => {
    setCartItems((items) => {
      const existingItem = items.find((item) => item.id === product.id)

      if (existingItem) {
        return items.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        )
      }

      return [...items, { ...product, quantity }]
    })
  }, [])
  const handleAddToCart = useCallback((product, quantity = 1) => {
    addItemToCart(product, quantity)
    setOpenCheckoutOnCartOpen(false)
    setIsCartOpen(true)
  }, [addItemToCart])
  const handleBuyNow = useCallback((product, quantity = 1) => {
    addItemToCart(product, quantity)
    setOpenCheckoutOnCartOpen(true)
    setIsCartOpen(true)
  }, [addItemToCart])
  const handleOpenProduct = useCallback((product) => {
    setSelectedProduct(product)
    setIsCartOpen(false)
    setOpenCheckoutOnCartOpen(false)
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <Header
        cartCount={cartItems.reduce((count, item) => count + item.quantity, 0)}
        onCartOpen={() => setIsCartOpen(true)}
      />
      {selectedProduct ? (
        <ProductDetail
          key={selectedProduct.id}
          product={selectedProduct}
          onBack={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
          onBuyNow={handleBuyNow}
          onOpenProduct={handleOpenProduct}
        />
      ) : selectedCategory ? (
        <Collection
          category={selectedCategory}
          onCategoryChange={setSelectedCategory}
          onBack={() => setSelectedCategory(null)}
          onAddToCart={handleAddToCart}
          onOpenProduct={handleOpenProduct}
        />
      ) : (
        <Home
          onAddToCart={handleAddToCart}
          onNavigateToCollection={setSelectedCategory}
          onOpenProduct={handleOpenProduct}
        />
      )}
      <Footer />
      <CartDrawer
        items={cartItems}
        isOpen={isCartOpen}
        openCheckoutOnOpen={openCheckoutOnCartOpen}
        onClose={handleCartClose}
        onQuantityChange={(productId, quantity) => {
          setCartItems((items) =>
            quantity < 1
              ? items.filter((item) => item.id !== productId)
              : items.map((item) =>
                  item.id === productId ? { ...item, quantity } : item,
                ),
          )
        }}
        onRemove={(productId) =>
          setCartItems((items) => items.filter((item) => item.id !== productId))
        }
        onAddItem={addItemToCart}
        onOpenProduct={handleOpenProduct}
      />
    </>
  )
}

export default App
