import { Badge } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCartShopping } from '@fortawesome/free-solid-svg-icons'
import { useCart } from '../../context/CartContext'

export const CartWidget = () => {
  const { getItemCount } = useCart()
  const count = getItemCount()

  return (
    <Link to="/cart" className="cart-widget">
      <FontAwesomeIcon icon={faCartShopping} size="lg" />
      {count > 0 && (
        <Badge pill className="border-0">
          {count}
        </Badge>
      )}
    </Link>
  )
}
