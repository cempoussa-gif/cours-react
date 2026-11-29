import { useEffect, useState } from "react";
import { useOutletContext } from "react-router";
import { API_URL } from "../constants.js";
import EtatRequete from "../components/EtatRequete.jsx";
import BarreRecherche from "../components/BarreRecherche.jsx";
import ListeArticles from "../components/ListeArticles.jsx";

function Articles() {
  const { favoris, toggleFavori } = useOutletContext();
  const [articles, setArticles] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState(null);
  const [recherche, setRecherche] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    const url = `${API_URL}/posts?_limit=12`;
    setChargement(true);
    setErreur(null);

    fetch(url, { signal: controller.signal })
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
        console.error("Échec du chargement de", url, e);
        const cause =
          e instanceof TypeError
            ? "Le serveur est injoignable. Vérifie ta connexion."
            : e.message;
        setErreur(`${cause} (adresse appelée : ${url})`);
        setChargement(false);
      });

    return () => controller.abort();
  }, []);

  const termes = recherche.trim().toLowerCase();
  const articlesFiltres = articles.filter((a) =>
    a.title.toLowerCase().includes(termes),
  );

  return (
    <section>
      <h1>Articles</h1>
      <p className="compteur-favoris">
        {favoris.length} article{favoris.length > 1 ? "s" : ""} en favori
      </p>
      <BarreRecherche valeur={recherche} onChange={setRecherche} />
      <EtatRequete chargement={chargement} erreur={erreur}>
        <ListeArticles
          articles={articlesFiltres}
          favorisIds={favoris.map((f) => f.id)}
          onToggleFavori={toggleFavori}
        />
      </EtatRequete>
    </section>
  );
}

export default Articles;
