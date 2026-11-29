function BarreRecherche({ valeur, onChange }) {
  return (
    <input
      type="search"
      className="recherche"
      placeholder="Rechercher un article par titre"
      aria-label="Rechercher un article par titre"
      value={valeur}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

export default BarreRecherche;
