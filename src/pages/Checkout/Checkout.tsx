import { useState } from 'react'
import { Container, Row, Col, Button, Alert } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCreditCard, faTrash } from '@fortawesome/free-solid-svg-icons'
import { Brief } from '../../features/cart/Brief'
import { useCart } from '../../context/CartContext'

export const Checkout = () => {
  const { cart, getTotal, getItemCount, clearCart } = useCart()
  const [purchased, setPurchased] = useState(false)

  const handlePurchase = () => {
    clearCart()
    setPurchased(true)
  }

  if (purchased) {
    return (
      <Container className="mt-4 text-center">
        <div className="checkout-container">
          <Alert variant="success" className="border-0">
            <Alert.Heading>Compra realizada con exito!</Alert.Heading>
            <p>Gracias por tu compra. Tu pedido esta siendo procesado.</p>
          </Alert>
          <Link to="/" className="btn btn-primary">
            Volver al catalogo
          </Link>
        </div>
      </Container>
    )
  }

  if (cart.length === 0) {
    return (
      <Container className="mt-4 text-center">
        <div className="checkout-container">
          <h2>Tu carrito esta vacio</h2>
          <p className="text-muted">Agrega productos para comenzar.</p>
          <Link to="/" className="btn btn-primary">
            Ver catalogo
          </Link>
        </div>
      </Container>
    )
  }

  const total = getTotal()

  return (
    <Container className="mt-4">
      <Row className="g-4">
        {/* Columna izquierda — Lista de productos */}
        <Col lg={8}>
          <div className="checkout-container">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h2 className="checkout-title mb-0">
                Productos <span>({getItemCount()})</span>
              </h2>
              <Button variant="link" className="text-muted p-0" onClick={clearCart} title="Vaciar carrito">
                <FontAwesomeIcon icon={faTrash} />
              </Button>
            </div>

            <Brief items={cart} />
          </div>
        </Col>

        {/* Columna derecha — Resumen de compra */}
        <Col lg={4}>
          <div className="checkout-container checkout-summary-card">
            <h3 className="checkout-summary-title mb-4">Resumen de compra</h3>

            <div className="checkout-summary-row">
              <span>Productos ({getItemCount()})</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div className="checkout-summary-row">
              <span>Envio</span>
              <span className="text-success">Gratis</span>
            </div>

            <div className="checkout-total-row">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>

            <Button className="btn-checkout" onClick={handlePurchase}>
              <FontAwesomeIcon icon={faCreditCard} className="me-2" />
              Finalizar compra
            </Button>
          </div>
        </Col>
      </Row>
    </Container>
  )
}
