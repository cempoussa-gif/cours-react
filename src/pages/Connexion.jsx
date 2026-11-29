import { Link, useOutletContext } from "react-router";

function Connexion() {
  const { connecte, setConnecte } = useOutletContext();

  return (
    <section>
      <h1>Connexion</h1>
      {connecte ? (
        <p>
          Tu es connecté. <Link to="/mon-espace">Accéder à mon espace</Link>
        </p>
      ) : (
        <>
          <p>La connexion est simulée : un clic suffit.</p>
          <button
            type="button"
            className="bouton"
            onClick={() => setConnecte(true)}
          >
            Se connecter
          </button>
        </>
      )}
    </section>
  );
}

export default Connexion;
