const express = require("express");
const router = express.Router();
const controller = require("../controllers/matchController");

router.get("/", controller.index);         // listar
router.get("/:id", controller.show);       // buscar por id
router.post("/", controller.store);        // registrar
router.put("/:id", controller.update);     // actualizar
router.delete("/:id", controller.destroy); // eliminar

module.exports = router;
