const express = require("express");
const router = express.Router();
const upload = require("../middlewares/upload");
const { body } = require("express-validator");
const productoCtrl = require("../controllers/productoController");

router.get("/", (req, res) => res.redirect("/productos"));
router.get("/productos", productoCtrl.listar);
router.get("/productos/crear", productoCtrl.formCrear);

router.post("/productos/crear",
    upload.single("imagen"),
    body("nombre").notEmpty().withMessage("Nombre requerido"),
    body("precio").isNumeric().withMessage("Precio numérico"),
    productoCtrl.crear
);

router.get("/productos/editar/:id", productoCtrl.formEditar);

router.post("/productos/editar/:id",
    upload.single("imagen"),
    productoCtrl.editar
);

router.get("/productos/eliminar/:id", productoCtrl.eliminar);

module.exports = router;
