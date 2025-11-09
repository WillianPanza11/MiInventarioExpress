const Producto = require("../models/Producto");
const { validationResult } = require("express-validator");

exports.listar = async (req, res) => {
    const productos = await Producto.find();
    res.render("productos", { productos });
};

exports.formCrear = (req, res) => {
    res.render("crear");
};

exports.crear = async (req, res) => {
    const errores = validationResult(req);
    if (!errores.isEmpty()) {
        return res.render("crear", { errores: errores.array(), data: req.body });
    }

    await Producto.create({
        nombre: req.body.nombre,
        precio: req.body.precio,
        descripcion: req.body.descripcion,
        imagen: req.file?.filename
    });

    res.redirect("/productos");
};

exports.formEditar = async (req, res) => {
    const producto = await Producto.findById(req.params.id);
    res.render("editar", { producto });
};

exports.editar = async (req, res) => {
    const update = {
        nombre: req.body.nombre,
        precio: req.body.precio,
        descripcion: req.body.descripcion
    };
    if (req.file?.filename) update.imagen = req.file.filename;

    await Producto.findByIdAndUpdate(req.params.id, update);
    res.redirect("/productos");
};

exports.eliminar = async (req, res) => {
    await Producto.findByIdAndDelete(req.params.id);
    res.redirect("/productos");
};
