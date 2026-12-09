import { NavLink, useLocation } from "react-router-dom";
import { Container, Nav, Navbar, NavDropdown } from "react-bootstrap";
import logo from "../assets/logo-prevarlis.png";
import "./NavBar.css";
import {
  FINANCE_BASE,
  CONSOLIDATION_BASE,
  labels,
  financeLinks,
  consolidationLinks,
} from "../config/navigation";

function Dropdown({ id, title, base, links, pathname }) {
    return (
        <NavDropdown title={title} id={id} active={pathname.startsWith(base)}>
            {links.map(({ path, label }) => (
                <NavDropdown.Item key={path} as={NavLink} to={`${base}/${path}`}>
                    {label}
                </NavDropdown.Item>
            ))}
        </NavDropdown>
    );
}

export default function NavBar() {
    const { pathname } = useLocation();

    return (
        <Navbar expand="lg" bg="white" className="shadow-sm" collapseOnSelect>
            <Container>
                <Navbar.Brand as={NavLink} to="/">
                    <img src={logo} alt={labels.brand} height="40" />
                </Navbar.Brand>

                <Navbar.Toggle aria-controls="main-navbar" />

                <Navbar.Collapse id="main-navbar">
                    <Nav className="ms-auto align-items-lg-center">
                        <Nav.Link as={NavLink} to="/" end>
                            {labels.home}
                        </Nav.Link>

                        <Dropdown
                            id="finance-dropdown"
                            title={labels.financeNewNeed}
                            base={FINANCE_BASE}
                            links={financeLinks}
                            pathname={pathname}
                        />

                        <Dropdown
                            id="consolidation-dropdown"
                            title={labels.creditConsolidation}
                            base={CONSOLIDATION_BASE}
                            links={consolidationLinks}
                            pathname={pathname}
                        />

                        <Nav.Link as={NavLink} to="/contact" className="nav-contact">
                            {labels.contact}
                        </Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}