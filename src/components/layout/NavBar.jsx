import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Container, Nav, Navbar, NavDropdown } from "react-bootstrap";
import logo from "../../assets/logo-prevarlis.png";
import "./NavBar.css";
import {
  FINANCE_BASE,
  CONSOLIDATION_BASE,
  labels,
  financeLinks,
  consolidationLinks,
} from "../../config/navigation";

// Ouverture au survol uniquement sur grand écran avec une souris.
// Sur mobile et tablette (tactile), le menu s'ouvre au clic.
const HOVER_QUERY = "(min-width: 992px) and (hover: hover)";
const canHover = () => window.matchMedia(HOVER_QUERY).matches;

function Dropdown({ id, title, base, links, pathname }) {
    const [show, setShow] = useState(false);

    function handleToggle(nextShow, meta) {
        // Avec la souris, le menu s'ouvre au survol.
        if (canHover()) {
            const event = meta.originalEvent;
            const mouseClick = meta.source === "click" && event?.detail > 0;
            const clickOnTitle =
                meta.source === "rootClose" && event?.type === "click" && event.target?.closest?.(`#${id}`);
            if (mouseClick || clickOnTitle) return;
        }
        setShow(nextShow);
    }

    return (
        <NavDropdown
            title={title}
            id={id}
            active={pathname.startsWith(base)}
            show={show}
            onToggle={handleToggle}
            onMouseEnter={() => canHover() && setShow(true)}
            onMouseLeave={() => canHover() && setShow(false)}
        >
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
    const [scrolled, setScrolled] = useState(false);

    // La barre devient translucide dès que la page n'est plus tout en haut
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 10);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <Navbar expand="lg" sticky="top" className={`shadow-sm${scrolled ? " navbar-scrolled" : ""}`} collapseOnSelect>
            <Container>
                <Navbar.Brand as={NavLink} to="/">
                    <img src={logo} alt={labels.brand} className="navbar-logo" />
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