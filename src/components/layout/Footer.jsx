import { Link } from "react-router-dom";
import { Container } from "react-bootstrap";
import logo from "../../assets/logo-prevarlis-footer.png";
import "./Footer.css";
import {
    FINANCE_BASE,
    CONSOLIDATION_BASE,
    labels,
    financeLinks,
    consolidationLinks,
    legalLinks
} from "../../config/navigation";

const YEAR = new Date().getFullYear();

export default function Footer() {
    return (
        <footer className="site-footer">
            <Container>
                <div className="row gy-4">
                    <div className="col-lg-4">
                        <Link to="/">
                        <img src={logo} alt={labels.brand} height="36" />
                        </Link>
                    </div>

                    <nav className="col-6 col-lg-3" aria-label={labels.financeNewNeed}>
                        <h2 className="footer-title">{labels.financeNewNeed}</h2>
                        <ul className="footer-list">
                            {financeLinks.map(({ path, label }) => (
                                <li key={path}>
                                <Link to={`${FINANCE_BASE}/${path}`}>{label}</Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <nav className="col-6 col-lg-3" aria-label={labels.creditConsolidation}>
                        <h2 className="footer-title">{labels.creditConsolidation}</h2>
                        <ul className="footer-list">
                            {consolidationLinks.map(({ path, label }) => (
                                <li key={path}>
                                <Link to={`${CONSOLIDATION_BASE}/${path}`}>{label}</Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <nav className="col-lg-2" aria-label="Informations">
                        <h2 className="footer-title">Prevarlis</h2>
                        <ul className="footer-list">
                            <li><Link to="/contact">{labels.contact}</Link></li>
                            {legalLinks.map(({ path, label }) => (
                                <li key={path}><Link to={path}>{label}</Link></li>
                            ))}
                        </ul>
                    </nav>
                </div>

                <hr className="footer-divider" />

                <p className="footer-copy">
                    © {YEAR} {labels.brand}. Tous droits réservés.
                </p>
            </Container>
        </footer>
    );
}