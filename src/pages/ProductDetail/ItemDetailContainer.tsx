import { Container, Spinner, Alert } from 'react-bootstrap'
import { useParams } from 'react-router-dom'
import { ItemDetail } from '../../features/products/ItemDetail'
import { useFetch } from '../../hooks/useFetch'
import { fetchProductById } from '../../services/api'
import type { Product } from '../../types'

export const ItemDetailContainer = () => {
  const { id } = useParams<{ id: string }>()
  const productId = Number(id)

  const { data: product, loading, error } = useFetch<Product>(
    (signal) => fetchProductById(productId, signal),
    [productId]
  )

  if (isNaN(productId)) {
    return (
      <Container className="mt-4">
        <Alert variant="danger">ID de producto invalido.</Alert>
      </Container>
    )
  }

  return (
    <Container className="mt-4">
      {loading && (
        <div className="text-center py-5">
          <Spinner animation="border" variant="primary" />
        </div>
      )}

      {error && <Alert variant="danger">{error}</Alert>}

      {product && <ItemDetail product={product} />}
    </Container>
  )
}
