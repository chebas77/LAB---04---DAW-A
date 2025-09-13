const express = require("express");
const router = express.Router();
const pokemonController = require("../controllers/pokemonController");

// Mostrar formulario y lista
router.get("/", pokemonController.list);

// Guardar nuevo Pokémon
router.post("/", pokemonController.save);

module.exports = router;
