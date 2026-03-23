import { Button } from 'react-bootstrap'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCartPlus } from '@fortawesome/free-solid-svg-icons'
import { useCart } from '../../context/CartContext'
import type { Product } from '../../types'

interface AddItemButtonProps {
  item: Product
  quantity: number
  onAdded?: () => void
}

export const AddItemButton = ({ item, quantity, onAdded }: AddItemButtonProps) => {
  const { addItem } = useCart()

  const handleAdd = () => {
    addItem(item, quantity)
    onAdded?.()
  }

  return (
    <Button variant="primary" onClick={handleAdd} disabled={quantity < 1}>
      <FontAwesomeIcon icon={faCartPlus} className="me-2" />
      Agregar al carrito
    </Button>
  )
}
