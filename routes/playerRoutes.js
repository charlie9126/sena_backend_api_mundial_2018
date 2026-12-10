const express = require("express");
const router = express.Router();
const controller = require("../controllers/playerController");

router.get("/", controller.index);          // listar (filtros: ?team=Japan, ?maxHeight=170)
router.get("/tallest", controller.tallest); // el o los más altos (va antes de /:id)
router.get("/:id", controller.show);        // buscar por id
router.post("/", controller.store);         // registrar
router.put("/:id", controller.update);      // actualizar
router.delete("/:id", controller.destroy);  // eliminar

module.exports = router;
