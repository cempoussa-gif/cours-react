import { useEffect, useState } from "react";
import { Link } from "react-router";
import { API_URL } from "../constants.js";
import EtatRequete from "../components/EtatRequete.jsx";

function Auteurs() {
  const [auteurs, setAuteurs] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    setChargement(true);
    setErreur(null);

    fetch(`${API_URL}/users`, { signal: controller.signal })
      .then((reponse) => {
        if (!reponse.ok)
          throw new Error(
            `Le serveur a répondu avec le code ${reponse.status}.`,
          );
        return reponse.json();
      })
      .then((donnees) => {
        setAuteurs(donnees);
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
      <h1>Auteurs</h1>
      <EtatRequete chargement={chargement} erreur={erreur}>
        <div className="grille">
          {auteurs.map((a) => (
            <article key={a.id} className="carte">
              <h3 className="carte-titre">
                <Link to={`/auteurs/${a.id}`}>{a.name}</Link>
              </h3>
              <p className="carte-extrait">
                @{a.username} · {a.company.name}
              </p>
            </article>
          ))}
        </div>
      </EtatRequete>
    </section>
  );
}

export default Auteurs;
