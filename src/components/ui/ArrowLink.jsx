import { Link } from "react-router-dom";

// Bouton-lien bleu avec reflet lumineux et flèche qui glisse au survol.
// Les styles (.btn-shine, .btn-arrow) sont dans index.css.
export default function ArrowLink({ to, children, className = "" }) {
  return (
    <Link to={to} className={`btn btn-brand btn-shine ${className}`.trim()}>
      {children}
      <svg
        className="btn-arrow"
        viewBox="0 0 24 24"
        width="18"
        height="18"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </Link>
  );
}