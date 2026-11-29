function ListeCommentaires({ commentaires }) {
  if (commentaires.length === 0) {
    return (
      <p className="etat">
        Aucun commentaire pour le moment. Écris le premier.
      </p>
    );
  }
  return (
    <ul className="commentaires">
      {commentaires.map((c) => (
        <li key={c.id} className="commentaire">
          <strong>{c.name}</strong>
          <p>{c.body}</p>
        </li>
      ))}
    </ul>
  );
}

export default ListeCommentaires;
