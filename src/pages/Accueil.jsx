import { useEffect, useState } from "react";
import { Link, useOutletContext } from "react-router";
import { API_URL } from "../constants.js";
import EtatRequete from "../components/EtatRequete.jsx";
import ListeArticles from "../components/ListeArticles.jsx";

function Accueil() {
  const { favoris, toggleFavori } = useOutletContext();
  const [articles, setArticles] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    setChargement(true);
    setErreur(null);

    fetch(`${API_URL}/posts?_limit=3`, { signal: controller.signal })
      .then((reponse) => {
        if (!reponse.ok)
          throw new Error(
            `Le serveur a répondu avec le code ${reponse.status}.`,
          );
        return reponse.json();
      })
      .then((donnees) => {
        setArticles(donnees);
        setChargement(false);
      })
      .catch((e) => {
        if (e.name === "AbortError") return;
        setErreur(
          e instanceof TypeError
            ? "Le serveur est injoignable. Vérifie ta connexion."
            : e.message,
        );
        setChargement(false);
      });

    return () => controller.abort();
  }, []);

  return (
    <section>
      <h1>Bienvenue sur Teranga Blog</h1>
      <p className="intro">
        Les articles de la communauté Teranga Academy, écrits par et pour les
        étudiants.
      </p>
      <h2>Derniers articles</h2>
      <EtatRequete chargement={chargement} erreur={erreur}>
        <ListeArticles
          articles={articles}
          favorisIds={favoris.map((f) => f.id)}
          onToggleFavori={toggleFavori}
        />
        <p>
          <Link to="/articles">Voir tous les articles</Link>
        </p>
      </EtatRequete>
    </section>
  );
}

export default Accueil;
