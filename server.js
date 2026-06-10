const express = require("express");

const app = express();
app.use(express.json());

let etudiants = [
  { id: 1, nom: "Saad", age: 20, filiere: "Développement Informatique" },
  { id: 2, nom: "Yassine", age: 21, filiere: "Réseaux" },
  { id: 3, nom: "Hiba", age: 19, filiere: "Gestion" },
];

// Afficher tous les étudiants
app.get("/etudiants", (req, res) => {
  res.json(etudiants);
});

// Afficher un étudiant par ID
app.get("/etudiants/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const etudiant = etudiants.find((e) => e.id === id);

  if (!etudiant) {
    return res.status(404).json({
      message: "Étudiant non trouvé",
    });
  }

  res.json(etudiant);
});

// Ajouter un étudiant
app.post("/etudiants", (req, res) => {
  const { nom, age, filiere } = req.body;

  const nouvelEtudiant = {
    id: etudiants.length + 1,
    nom,
    age,
    filiere,
  };

  etudiants.push(nouvelEtudiant);

  res.status(201).json({
    message: "Étudiant ajouté avec succès",
    nouvelEtudiant,
  });
});

// Modifier un étudiant
app.put("/etudiants/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const index = etudiants.findIndex((e) => e.id === id);

  if (index === -1) {
    return res.status(404).json({
      message: "Étudiant non trouvé",
    });
  }

  etudiants[index] = {
    ...etudiants[index],
    ...req.body,
  };

  res.json({
    message: "Étudiant modifié avec succès",
    etudiant: etudiants[index],
  });
});

// Supprimer un étudiant
app.delete("/etudiants/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const index = etudiants.findIndex((e) => e.id === id);

  if (index === -1) {
    return res.status(404).json({
      message: "Étudiant non trouvé",
    });
  }

  const etudiantSupprime = etudiants[index];

  etudiants.splice(index, 1);

  res.json({
    message: "Étudiant supprimé avec succès",
    etudiantSupprime,
  });
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
});