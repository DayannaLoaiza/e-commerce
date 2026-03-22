/** Producto segun la estructura de FakeStoreAPI */
export interface Product {
  id: number
  title: string
  price: number
  description: string
  category: string
  image: string
  rating: {
    rate: number
    count: number
  }
}

/** Item dentro del carrito de compras */
export interface CartItem {
  item: Product
  quantity: number
}

/** Contrato del contexto del carrito*/
export interface CartContextType {
  cart: CartItem[]
  addItem: (item: Product, quantity: number) => void
  removeItem: (itemId: number) => void
  clearCart: () => void
  getTotal: () => number
  getItemCount: () => number
  isInCart: (itemId: number) => boolean
}
