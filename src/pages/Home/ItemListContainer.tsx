import { Container, Spinner, Alert } from 'react-bootstrap'
import { useParams } from 'react-router-dom'
import { ItemList } from '../../features/products/ItemList'
import { useFetch } from '../../hooks/useFetch'
import { fetchProducts, fetchProductsByCategory } from '../../services/api'
import type { Product } from '../../types'

interface ItemListContainerProps {
  greeting?: string
}

export const ItemListContainer = ({ greeting }: ItemListContainerProps) => {
  const { categoryId } = useParams<{ categoryId: string }>()

  const { data: products, loading, error } = useFetch<Product[]>(
    (signal) =>
      categoryId
        ? fetchProductsByCategory(categoryId, signal)
        : fetchProducts(signal),
    [categoryId]
  )

  const title = categoryId
    ? categoryId.charAt(0).toUpperCase() + categoryId.slice(1)
    : null

  return (
    <Container className="mt-2">
      <div className="hero-section">
        <p className="hero-subtitle">
          {title ? title : 'Colección de nueva temporada'}
        </p>
        <h1 className="hero-title">
          {title
            ? `Explore ${title}`
            : greeting ?? 'Discover Curated Essentials'}
        </h1>
        <p className="hero-description">
          Productos cuidadosamente seleccionados para un estilo de vida moderno y exigente.
        </p>
        {products && (
          <p className="hero-count">{products.length} products</p>
        )}
      </div>

      {loading && (
        <div className="text-center py-5">
          <Spinner animation="border" variant="secondary" />
        </div>
      )}

      {error && <Alert variant="danger">{error}</Alert>}

      {products && <ItemList products={products} />}
    </Container>
  )
}
