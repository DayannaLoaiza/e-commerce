import { Card } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import type { Product } from '../../types'

interface ItemProps {
  product: Product
}

export const Item = ({ product }: ItemProps) => {
  return (
    <Link to={`/item/${product.id}`} className="text-decoration-none">
      <Card className="product-card">
        <Card.Img
          variant="top"
          src={product.image}
          alt={product.title}
          className="product-img"
        />
        <Card.Body className="px-1 pt-3 pb-0">
          <p className="product-category-label">{product.category}</p>
          <p className="product-title">{product.title}</p>
          <div className="product-price-row">
            <span className="product-price">${product.price.toFixed(2)}</span>
          </div>
        </Card.Body>
      </Card>
    </Link>
  )
}
