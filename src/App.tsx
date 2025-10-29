import { useState, useEffect } from "react";
// importation de fichier JSON qui contient les super-héros
import SuperHeros from "./SuperHeros.json";

function App() {
  const nom = "Fahmi Meriem";

  //  déclaration d'un compteur, initialisé à 0
  const [compteur, setCompteur] = useState(0);

  // Utilisation de  useState pour stocker le texte de recherche
  const [recherche, setRecherche] = useState("");

  // A l'aide de useEffect le titre de la page change à chaque fois que le compteur change
  useEffect(() => {
    document.title = `Compteur : ${compteur}`;
  }, [compteur]);

  //   filtre la liste des super-héros selon le texte tapé dans le champ de recherche
  const herosFiltres = SuperHeros.filter((hero) =>
    hero.name.toLowerCase().includes(recherche.toLowerCase())
  );

  //  Affichage de contenu de ma page
  return (
    <main
      style={{
        fontFamily: "system-ui",
        padding: "2rem",
        backgroundColor: "#f7f5f2",
        textAlign: "center",
        minHeight: "100vh",
      }}
    >
      {/* Affichage de  mon nom avec un message */}
      <h1 style={{ color: "#333" }}>
        Bonjour {nom}, c'est ma première utilisation de React !
      </h1>

      {/* Affichade de la valeur du compteur */}
      <h2 style={{ color: "#555", marginTop: "2rem" }}>
        Compteur : {compteur}
      </h2>

      {/*  deux boutons : un pour augmenter, un pour réinitialiser */}
      <div style={{ marginTop: "1.5rem" }}>
        {/* Ce bouton augmente la valeur du compteur */}
        <button
          onClick={() => setCompteur(compteur + 1)}
          style={{
            backgroundColor: "#7e9f98",
            color: "white",
            border: "none",
            padding: "0.7rem 1.2rem",
            marginRight: "1rem",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          +
        </button>

        {/* Ce bouton remet le compteur à zéro */}
        <button
          onClick={() => setCompteur(0)}
          style={{
            backgroundColor: "#917979",
            color: "white",
            border: "none",
            padding: "0.7rem 1.2rem",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Réinitialiser
        </button>
      </div>

      {/* Affichage du nombre total de super-héros */}
      <h2 style={{ color: "#444", marginTop: "3rem" }}>
        Il y a {SuperHeros.length} super-héros dans la base.
      </h2>

      {/* Champ de recherche pour filtrer les super-héros */}
      <input
        type="text"
        placeholder="Rechercher un super-héros..."
        value={recherche}
        onChange={(e) => setRecherche(e.target.value)}
        style={{
          marginTop: "1rem",
          padding: "0.6rem",
          width: "60%",
          borderRadius: "6px",
          border: "1px solid #ccc",
        }}
      />

      {/* Liste des super-héros affichés dynamiquement */}
      <ul
        style={{
          listStyle: "none",
          padding: 0,
          marginTop: "1rem",
          color: "#222",
        }}
      >
        {herosFiltres.map((hero) => (
          <li
            key={hero.id}
            style={{
              backgroundColor: "#e6e4e0",
              margin: "0.5rem auto",
              width: "50%",
              padding: "0.5rem",
              borderRadius: "6px",
            }}
          >
            {hero.name}
          </li>
        ))}
      </ul>
    </main>
  );
}

export default App;
