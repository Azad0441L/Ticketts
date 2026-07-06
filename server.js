const express = require("express");
const app = express();
app.use(express.json());
const tikets = [
  { id: 1, nom: "Azad", prenom: "Gulam hussain" },
  { id: 2, nom: "Unes", prenom: "Tareq" },
   {id: 3, nom: "Fati", prenom: "Mouatasim" },
];
app.get("/", (req, res) => {
  res.json({message:"l'api fonctionne bien"});
});
app.get("/tikets", (req, res) => {
  res.json(tikets);
});
app.get("/tikets/:id", (req, res) => {
  const ticket = tikets.find((e) => e.id == req.params.id);
  if (ticket) {
    res.json(ticket);
  } else {
    res.status(404).json({ message: "ticket non trouver" });
  }
});
app.put("/ticket/:id", (req, res) => {
  const ticket = tickets.find((e) => e.id == req.params.id);
  if (ticket) {
    if (req.body.nom) ticket.nom = req.body.nom;
    if (req.body.prenom) ticket.prenom = req.body.prenom;
    res.json(ticket);
  } else {
    res.status(404).json({ message: "ticket non trouvé" });
  }
});
