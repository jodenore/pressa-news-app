import { Container } from "react-bootstrap";

const Footer = () => {
  return (
    <footer className="app-footer">
      <Container>
        <p>© {new Date().getFullYear()} Pressa</p>
      </Container>
    </footer>
  );
};
export default Footer;
