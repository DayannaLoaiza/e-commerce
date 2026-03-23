import { useState } from 'react'
import { Row, Col } from 'react-bootstrap'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faStar } from '@fortawesome/free-solid-svg-icons'
import { ItemQuantitySelector } from '../../components/ItemQuantitySelector/ItemQuantitySelector'
import { AddItemButton } from '../../components/AddItemButton/AddItemButton'
import { useCart } from '../../context/CartContext'
import { Link } from 'react-router-dom'
import type { Product } from '../../types'

interface ItemDetailProps {
  product: Product
}

export const ItemDetail = ({ product }: ItemDetailProps) => {
  const [quantity, setQuantity] = useState(1)
  const { isInCart } = useCart()
  const stock = product.rating.count

  return (
    <Row className="g-4">
      <Col md={6}>
        <img
          src={product.image}
          alt={product.title}
          className="product-detail-img"
        />
      </Col>

      <Col md={6}>
        <p className="product-category-label mb-2">{product.category}</p>
        <h2>{product.title}</h2>
        <p className="text-muted">{product.description}</p>

        <div className="d-flex align-items-center gap-2 mb-3">
          <FontAwesomeIcon icon={faStar} className="text-warning" />
          <span>{product.rating.rate}</span>
          <span className="text-muted">({stock} disponibles)</span>
        </div>

        <h3 className="mb-4">${product.price.toFixed(2)}</h3>

        {isInCart(product.id) ? (
          <div>
            <p className="fw-bold" style={{ color: '#6b8f71' }}>
              Producto ya en el carrito
            </p>
            <Link to="/cart" className="btn btn-outline-primary">
              Ir al carrito
            </Link>
          </div>
        ) : (
          <div className="d-flex align-items-center gap-3">
            <ItemQuantitySelector
              stock={stock}
              quantity={quantity}
              onQuantityChange={setQuantity}
            />
            <AddItemButton
              item={product}
              quantity={quantity}
              onAdded={() => setQuantity(1)}
            />
          </div>
        )}
      </Col>
    </Row>
  )
}
