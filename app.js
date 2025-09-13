const express = require("express");
const app = express();
const path = require("path");
const pokemonRoutes = require("./routes/pokemonRoutes");
// Configurar el motor de vistas
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Servir archivos estáticos desde "public"
app.use(express.static(path.join(__dirname, "public")));

// Importar rutas
const mainRoutes = require("./routes/mainRoutes");
app.use(express.urlencoded({ extended: true })); // <--- necesario para req.body
app.use(express.json());
app.use("/", mainRoutes);

app.use("/pokemon", pokemonRoutes);
// Iniciar el servidor
const PORT = 3000;
app.listen(PORT, () => console.log(`Servidor en http://localhost:${PORT}`));

// Middleware 404 - cuando no se encuentra la ruta
app.use((req, res, next) => {
  res.status(404).render('notFound', { url: req.originalUrl });
});

