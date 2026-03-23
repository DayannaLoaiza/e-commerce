import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import type { CartContextType, CartItem, Product } from '../types'

const CartContext = createContext<CartContextType | undefined>(undefined)

export const useCart = (): CartContextType => {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart debe usarse dentro de un <CartProvider>')
  }
  return context
}

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([])

  const addItem = useCallback((item: Product, quantity: number) => {
    setCart((prev) => {
      const existing = prev.find((ci) => ci.item.id === item.id)
      if (existing) {
        return prev.map((ci) =>
          ci.item.id === item.id
            ? { ...ci, quantity: ci.quantity + quantity }
            : ci
        )
      }
      return [...prev, { item, quantity }]
    })
  }, [])

  const removeItem = useCallback((itemId: number) => {
    setCart((prev) => prev.filter((ci) => ci.item.id !== itemId))
  }, [])

  const clearCart = useCallback(() => {
    setCart([])
  }, [])

  const getTotal = useMemo(
    () => () => cart.reduce((sum, ci) => sum + ci.item.price * ci.quantity, 0),
    [cart]
  )

  const getItemCount = useMemo(
    () => () => cart.reduce((sum, ci) => sum + ci.quantity, 0),
    [cart]
  )

  const isInCart = useCallback(
    (itemId: number) => cart.some((ci) => ci.item.id === itemId),
    [cart]
  )

  const value = useMemo<CartContextType>(
    () => ({ cart, addItem, removeItem, clearCart, getTotal, getItemCount, isInCart }),
    [cart, addItem, removeItem, clearCart, getTotal, getItemCount, isInCart]
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
