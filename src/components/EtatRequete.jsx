function EtatRequete({ chargement, erreur, children }) {
  if (chargement) {
    return <p className="etat">Chargement en cours…</p>;
  }
  if (erreur) {
    return (
      <p className="etat etat-erreur" role="alert">
        Impossible d'afficher ces données : {erreur}
      </p>
    );
  }
  return children;
}

export default EtatRequete;
