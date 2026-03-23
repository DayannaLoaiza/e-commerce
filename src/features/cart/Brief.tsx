import { Button } from 'react-bootstrap'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTrash, faMinus, faPlus } from '@fortawesome/free-solid-svg-icons'
import { useCart } from '../../context/CartContext'
import type { CartItem } from '../../types'

interface BriefProps {
  items: CartItem[]
}

export const Brief = ({ items }: BriefProps) => {
  const { addItem, removeItem } = useCart()

  return (
    <div>
      {items.map((ci) => (
        <div className="checkout-item d-flex gap-3 align-items-start" key={ci.item.id}>
          <img
            src={ci.item.image}
            alt={ci.item.title}
            className="checkout-item-img"
          />
          <div className="flex-grow-1">
            <p className="mb-0 fw-medium">{ci.item.title}</p>
            <p className="checkout-item-category mb-2">{ci.item.category}</p>
            <div className="d-flex justify-content-between align-items-center">
              <div className="qty-inline">
                <button
                  className="btn"
                  onClick={() => {
                    if (ci.quantity <= 1) {
                      removeItem(ci.item.id)
                    } else {
                      addItem(ci.item, -1)
                    }
                  }}
                >
                  <FontAwesomeIcon icon={faMinus} />
                </button>
                <span className="qty-value">{ci.quantity}</span>
                <button
                  className="btn"
                  onClick={() => addItem(ci.item, 1)}
                >
                  <FontAwesomeIcon icon={faPlus} />
                </button>
              </div>
              <span className="fw-bold">${(ci.item.price * ci.quantity).toFixed(2)}</span>
            </div>
          </div>
          <Button
            variant="link"
            className="text-muted p-0 ms-2"
            onClick={() => removeItem(ci.item.id)}
            title="Eliminar"
          >
            <FontAwesomeIcon icon={faTrash} size="sm" />
          </Button>
        </div>
      ))}
    </div>
  )
}
