import { Row, Col, Alert } from 'react-bootstrap'
import { Item } from './Item'
import type { Product } from '../../types'

interface ItemListProps {
  products: Product[]
}

export const ItemList = ({ products }: ItemListProps) => {
  if (products.length === 0) {
    return <Alert variant="info">No se encontraron productos.</Alert>
  }

  return (
    <Row xs={1} sm={2} md={3} lg={4} className="g-4">
      {products.map((product) => (
        <Col key={product.id}>
          <Item product={product} />
        </Col>
      ))}
    </Row>
  )
}
