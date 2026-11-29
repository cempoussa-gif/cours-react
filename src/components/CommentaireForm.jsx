import { useState } from "react";

function CommentaireForm({ onAjouter }) {
  const [nom, setNom] = useState("");
  const [message, setMessage] = useState("");
  const [erreur, setErreur] = useState("");

  function soumettre(e) {
    e.preventDefault();
    if (nom.trim() === "") {
      setErreur("Le nom est obligatoire.");
      return;
    }
    if (message.trim().length < 10) {
      setErreur("Le message doit contenir au moins 10 caractères.");
      return;
    }
    onAjouter({ id: Date.now(), name: nom.trim(), body: message.trim() });
    setNom("");
    setMessage("");
    setErreur("");
  }

  return (
    <form className="formulaire" onSubmit={soumettre} noValidate>
      <label className="champ-label">
        Nom
        <input
          className="champ"
          type="text"
          value={nom}
          onChange={(e) => setNom(e.target.value)}
        />
      </label>
      <label className="champ-label">
        Message
        <textarea
          className="champ"
          rows="4"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </label>
      {erreur && (
        <p className="erreur-form" role="alert">
          {erreur}
        </p>
      )}
      <button type="submit" className="bouton">
        Publier le commentaire
      </button>
    </form>
  );
}

export default CommentaireForm;
