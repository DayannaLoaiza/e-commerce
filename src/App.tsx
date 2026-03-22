import { Container } from 'react-bootstrap'
import { useFetch } from './hooks/useFetch'
import { fetchProducts } from './services/api'

export const App = () => {
  const { data, loading, error } = useFetch(() => fetchProducts())
  console.log('Products:', data, 'Loading:', loading, 'Error:', error)
  return (
    <Container className="mt-4">
      <h1>E-Commerce Store</h1>
      <p className="text-muted">Proyecto en construccion</p>
    </Container>
  )
}
