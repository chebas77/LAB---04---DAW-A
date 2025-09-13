// "Base de datos" en memoria
const pokedex = [];

// Mostrar formulario y lista
const list = (req, res) => {
  res.render("pokemon", { pokemons: pokedex });
};


// Guardar nuevo Pokémon
const save = (req, res) => {
  const { nombre, tipo, region, nivel, habilidad } = req.body;
  pokedex.push({ nombre, tipo, region, nivel, habilidad });
  res.redirect("/pokemon");
};

// Exportar funciones correctamente
module.exports = { list, save };
