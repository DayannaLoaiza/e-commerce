import { Button } from 'react-bootstrap'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMinus, faPlus } from '@fortawesome/free-solid-svg-icons'

interface ItemQuantitySelectorProps {
  stock: number
  quantity: number
  onQuantityChange: (newQuantity: number) => void
}

export const ItemQuantitySelector = ({
  stock,
  quantity,
  onQuantityChange,
}: ItemQuantitySelectorProps) => {
  return (
    <div className="d-flex align-items-center gap-2">
      <Button
        variant="outline-secondary"
        size="sm"
        onClick={() => onQuantityChange(quantity - 1)}
        disabled={quantity <= 1}
      >
        <FontAwesomeIcon icon={faMinus} />
      </Button>

      <span className="quantity-display">{quantity}</span>

      <Button
        variant="outline-secondary"
        size="sm"
        onClick={() => onQuantityChange(quantity + 1)}
        disabled={quantity >= stock}
      >
        <FontAwesomeIcon icon={faPlus} />
      </Button>
    </div>
  )
}
