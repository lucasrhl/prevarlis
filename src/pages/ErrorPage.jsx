import { Link, useRouteError, isRouteErrorResponse } from "react-router-dom";

export default function ErrorPage() {
  const error = useRouteError();

  const is404 = isRouteErrorResponse(error) && error.status === 404;

  return (
    <>
      <title>{is404 ? "Page introuvable | Prevarlis" : "Erreur | Prevarlis"}</title>
      <div className="container my-5 text-center">
        <h1>{is404 ? "Page introuvable" : "Une erreur est survenue"}</h1>
        <p>
          {is404
            ? "La page que vous cherchez n'existe pas."
            : "Quelque chose s'est mal passé. Réessayez plus tard."}
        </p>
        <Link to="/">Retour à l'accueil</Link>
      </div>
    </>
  );
}