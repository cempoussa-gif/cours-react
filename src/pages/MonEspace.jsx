import { Navigate, useOutletContext } from "react-router";

function MonEspace() {
  const { connecte, setConnecte, favoris } = useOutletContext();

  if (!connecte) {
    return <Navigate to="/connexion" replace />;
  }

  return (
    <section>
      <h1>Mon espace</h1>
      <p>
        Bienvenue ! Tu as {favoris.length} article
        {favoris.length > 1 ? "s" : ""} en favori.
      </p>
      <button
        type="button"
        className="bouton"
        onClick={() => setConnecte(false)}
      >
        Se déconnecter
      </button>
    </section>
  );
}

export default MonEspace;
