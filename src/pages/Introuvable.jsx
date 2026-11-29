import { Link } from "react-router";

function Introuvable() {
  return (
    <section>
      <h1>Page introuvable</h1>
      <p className="etat">Cette adresse n'existe pas sur Teranga Blog.</p>
      <p>
        <Link to="/">Retourner à l'accueil</Link>
      </p>
    </section>
  );
}

export default Introuvable;
