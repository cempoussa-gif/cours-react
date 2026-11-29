import { Link, useOutletContext } from "react-router";
import ListeArticles from "../components/ListeArticles.jsx";

function Favoris() {
  const { favoris, toggleFavori } = useOutletContext();

  return (
    <section>
      <h1>Mes favoris</h1>
      {favoris.length === 0 ? (
        <p className="etat">
          Tu n'as aucun favori.{" "}
          <Link to="/articles">Parcours les articles</Link> et ajoute ceux qui
          te plaisent.
        </p>
      ) : (
        <ListeArticles
          articles={favoris}
          favorisIds={favoris.map((f) => f.id)}
          onToggleFavori={toggleFavori}
        />
      )}
    </section>
  );
}

export default Favoris;
