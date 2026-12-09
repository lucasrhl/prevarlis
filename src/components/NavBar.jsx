import { NavLink, useLocation } from "react-router-dom";
import { Container, Nav, Navbar, NavDropdown } from "react-bootstrap";

const FINANCE_BASE = "/finance-new-need";

const financeLinks = [
  { to: `${FINANCE_BASE}/inheritance-financing`, label: "Inheritance Financing" },
  { to: `${FINANCE_BASE}/lifetime-mortgage-loan`, label: "Lifetime Mortgage Loan" },
  { to: `${FINANCE_BASE}/mortgage-loan`, label: "Mortgage Loan" },
  { to: `${FINANCE_BASE}/redemption-balance`, label: "Redemption Balance" },
];

export default function NavBar() {
    const { pathname } = useLocation();

    return <>
        <Navbar expand="lg" bg="light" collapseOnSelect>
            <Container>
                <Navbar.Brand as={NavLink} to="/">
                    MonSite
                </Navbar.Brand>

                <Navbar.Toggle aria-controls="main-navbar" />

                <Navbar.Collapse id="main-navbar">
                <Nav className="me-auto">
                    <Nav.Link as={NavLink} to="/" end>
                        Accueil
                    </Nav.Link>

                    <NavDropdown
                    title="FinanceNewNeed"
                    id="finance-dropdown"
                    active={pathname.startsWith(FINANCE_BASE)}
                    >
                    {financeLinks.map(({ to, label }) => (
                        <NavDropdown.Item key={to} as={NavLink} to={to}>
                        {label}
                        </NavDropdown.Item>
                    ))}
                    </NavDropdown>

                    <Nav.Link as={NavLink} to="/contact">
                    Contact
                    </Nav.Link>
                </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    </>;
}