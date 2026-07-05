import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { NavLink } from "react-router-dom";
import SearchForm from "../features/filters/SearchForm";
const Header = () => {
  return (
    <header className="app-header">
      <Navbar expand="lg">
        <Container>
          <Navbar.Brand as={NavLink} to="/">
            Pressa
          </Navbar.Brand>

          <Navbar.Toggle
            aria-controls="primary-navigation"
            aria-label="Toggle navigation"
          />

          <Navbar.Collapse id="primary-navigation">
            <Nav>
              <Nav.Link as={NavLink} to="/" end>
                Home
              </Nav.Link>

              <Nav.Link as={NavLink} to="/saved">
                Saved
              </Nav.Link>
            </Nav>
            <SearchForm />
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </header>
  );
};
export default Header;
