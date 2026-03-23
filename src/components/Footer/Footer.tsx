import { Container } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGem } from '@fortawesome/free-solid-svg-icons'

export const Footer = () => {
  const year = new Date().getFullYear()

  return (
    <footer className="footer-curated">
      <Container>
        <div className="footer-content">
          <div className="footer-brand">
            <Link to="/" className="text-decoration-none footer-logo">
              <FontAwesomeIcon icon={faGem} className="me-2 text-accent" />
              E-Commerce
            </Link>
            <p className="footer-tagline">
              Productos cuidadosamente seleccionados para un estilo de vida moderno y exigente.
            </p>
          </div>

          <div className="footer-links">
            <h6 className="footer-heading">Navigation</h6>
            <Link to="/">Home</Link>
            <Link to="/cart">Cart</Link>
          </div>

          <div className="footer-links">
            <h6 className="footer-heading">Categories</h6>
            <Link to="/category/electronics">Electronics</Link>
            <Link to="/category/jewelery">Jewelery</Link>
            <Link to="/category/men's clothing">Men's Clothing</Link>
            <Link to="/category/women's clothing">Women's Clothing</Link>
          </div>
        </div>
        
        <div className="footer-bottom">
          <span>&copy; {year} E-Commerce. All rights reserved.</span>
        </div>
      </Container>
    </footer>
  )
}
