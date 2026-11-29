import ArticleCard from "./ArticleCard.jsx";

function ListeArticles({ articles, favorisIds, onToggleFavori }) {
  if (articles.length === 0) {
    return <p className="etat">Aucun article à afficher.</p>;
  }
  return (
    <div className="grille">
      {articles.map((article) => (
        <ArticleCard
          key={article.id}
          article={article}
          estFavori={favorisIds.includes(article.id)}
          onToggleFavori={onToggleFavori}
        />
      ))}
    </div>
  );
}

export default ListeArticles;
