import { useState } from "react";
import { Link, NavLink, Outlet } from "react-router";

function LayoutPrincipal() {
  // On retient l'article entier : la page Favoris peut ainsi afficher un titre sans nouvelle requête.
  const [favoris, setFavoris] = useState([]);
  const [connecte, setConnecte] = useState(false);

  function toggleFavori(article) {
    setFavoris((precedents) =>
      precedents.some((f) => f.id === article.id)
        ? precedents.filter((f) => f.id !== article.id)
        : [...precedents, article],
    );
  }

  return (
    <div className="app">
      <header className="entete">
        <Link to="/" className="logo-lien">
          <img
            src="/logo-teranga-blog.png"
            alt="Teranga Blog, retour à l'accueil"
            className="logo"
          />
        </Link>
        <nav className="nav">
          <NavLink to="/" end>
            Accueil
          </NavLink>
          <NavLink to="/articles">Articles</NavLink>
          <NavLink to="/auteurs">Auteurs</NavLink>
          <NavLink to="/favoris">
            Favoris <span className="compteur">{favoris.length}</span>
          </NavLink>
          {connecte ? (
            <NavLink to="/mon-espace">Mon espace</NavLink>
          ) : (
            <NavLink to="/connexion">Connexion</NavLink>
          )}
        </nav>
      </header>
      <main className="contenu">
        <Outlet context={{ favoris, toggleFavori, connecte, setConnecte }} />
      </main>
      <footer className="pied">Teranga Blog · Teranga Academy</footer>
    </div>
  );
}

export default LayoutPrincipal;
