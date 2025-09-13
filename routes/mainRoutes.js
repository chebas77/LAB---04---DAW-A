const express = require("express");
const router = express.Router();
const mainController = require("../controllers/mainController");

// Rutas GET
router.get("/", mainController.home);
router.get("/about", mainController.about);
router.get("/contact", mainController.contact);
router.get("/admin", mainController.admin);

// Ruta POST (para tu formulario)
router.post("/contact", mainController.saveContact);

module.exports = router;
