import { Link } from "react-router";

function ArticleCard({ article, estFavori, onToggleFavori }) {
  const extrait =
    article.body.length > 100 ? article.body.slice(0, 100) + "…" : article.body;

  return (
    <article className="carte">
      <h3 className="carte-titre">
        <Link to={`/articles/${article.id}`}>{article.title}</Link>
      </h3>
      <p className="carte-extrait">{extrait}</p>
      <button
        type="button"
        className={
          estFavori ? "bouton bouton-favori actif" : "bouton bouton-favori"
        }
        onClick={() => onToggleFavori(article)}
        aria-pressed={estFavori}
      >
        {estFavori ? "★ Retirer des favoris" : "☆ Ajouter aux favoris"}
      </button>
    </article>
  );
}

export default ArticleCard;
