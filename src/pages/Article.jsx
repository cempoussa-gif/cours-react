import { useEffect, useState } from "react";
import { Link, useOutletContext, useParams } from "react-router";
import { API_URL } from "../constants.js";
import EtatRequete from "../components/EtatRequete.jsx";
import ListeCommentaires from "../components/ListeCommentaires.jsx";
import CommentaireForm from "../components/CommentaireForm.jsx";

function Article() {
  const { id } = useParams();
  const { favoris, toggleFavori } = useOutletContext();
  const [article, setArticle] = useState(null);
  const [commentaires, setCommentaires] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    setChargement(true);
    setErreur(null);

    Promise.all([
      fetch(`${API_URL}/posts/${id}`, { signal }),
      fetch(`${API_URL}/posts/${id}/comments`, { signal }),
    ])
      .then(([repArticle, repCommentaires]) => {
        if (!repArticle.ok)
          throw new Error(`Article introuvable (code ${repArticle.status}).`);
        if (!repCommentaires.ok)
          throw new Error(
            `Commentaires indisponibles (code ${repCommentaires.status}).`,
          );
        return Promise.all([repArticle.json(), repCommentaires.json()]);
      })
      .then(([donneesArticle, donneesCommentaires]) => {
        setArticle(donneesArticle);
        setCommentaires(donneesCommentaires);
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
  }, [id]);

  function ajouterCommentaire(commentaire) {
    setCommentaires((precedents) => [...precedents, commentaire]);
  }

  const estFavori =
    article !== null && favoris.some((f) => f.id === article.id);

  return (
    <section>
      <p>
        <Link to="/articles">← Retour aux articles</Link>
      </p>
      <EtatRequete chargement={chargement} erreur={erreur}>
        {article && (
          <>
            <h1>{article.title}</h1>
            <p className="meta">
              Par{" "}
              <Link to={`/auteurs/${article.userId}`}>
                l'auteur n° {article.userId}
              </Link>
            </p>
            <p className="texte-article">{article.body}</p>
            <button
              type="button"
              className={
                estFavori
                  ? "bouton bouton-favori actif"
                  : "bouton bouton-favori"
              }
              onClick={() => toggleFavori(article)}
              aria-pressed={estFavori}
            >
              {estFavori ? "★ Retirer des favoris" : "☆ Ajouter aux favoris"}
            </button>

            <h2>Commentaires ({commentaires.length})</h2>
            <ListeCommentaires commentaires={commentaires} />
            <h3>Laisser un commentaire</h3>
            <CommentaireForm onAjouter={ajouterCommentaire} />
          </>
        )}
      </EtatRequete>
    </section>
  );
}

export default Article;
