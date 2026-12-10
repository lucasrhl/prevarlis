export default function LegalNotice() {
  return (
    <>
      <title>Mentions légales | Prevarlis</title>
      <h1>Mentions légales</h1>

      <h2 className="h4 mt-4">Éditeur du site</h2>
      <p>
        [Raison sociale], [forme juridique] au capital de [montant] €<br />
        Siège social : [adresse]<br />
        SIREN : [numéro] – RCS [ville]<br />
        Directeur de la publication : [nom]<br />
        Contact : [email] – [téléphone]
      </p>

      <h2 className="h4 mt-4">Activité réglementée</h2>
      <p>
        [Statut : courtier en opérations de banque et en services de paiement,
        etc.] – immatriculation ORIAS n° [numéro] (www.orias.fr).<br />
        Autorité de contrôle : ACPR, 4 place de Budapest, 75009 Paris.<br />
        Assurance responsabilité civile professionnelle : [assureur, n° de contrat].
      </p>

      <h2 className="h4 mt-4">Médiation</h2>
      <p>
        En cas de litige, vous pouvez recourir gratuitement au médiateur :
        [nom et coordonnées du médiateur].
      </p>

      <h2 className="h4 mt-4">Hébergeur</h2>
      <p>[Nom de l'hébergeur], [adresse], [site web]</p>

      <h2 className="h4 mt-4">Propriété intellectuelle</h2>
      <p>
        L'ensemble des contenus de ce site (textes, logo, images) est protégé.
        Toute reproduction sans autorisation est interdite.
      </p>
    </>
  );
}