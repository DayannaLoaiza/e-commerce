import { Navbar, Container, Nav } from 'react-bootstrap'
import { Link, NavLink } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGem } from '@fortawesome/free-solid-svg-icons'
import { CartWidget } from '../CartWidget/CartWidget'
import { useFetch } from '../../hooks/useFetch'
import { fetchCategories } from '../../services/api'

export const NavBar = () => {
  const { data: categories } = useFetch<string[]>(
    (signal) => fetchCategories(signal),
    []
  )

  return (
    <Navbar className="navbar-curated" expand="lg" sticky="top">
      <Container>
        <Navbar.Brand as={Link} to="/">
          <FontAwesomeIcon icon={faGem} className="me-2 text-accent" />
          E-Commerce
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="main-nav" />

        <Navbar.Collapse id="main-nav">
          <Nav className="mx-auto">
            <Nav.Link as={NavLink} to="/" end>
              All
            </Nav.Link>
            {categories?.map((cat) => (
              <Nav.Link as={NavLink} to={`/category/${cat}`} key={cat}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </Nav.Link>
            ))}
          </Nav>

          <CartWidget />
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}
