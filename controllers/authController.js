const Usuario = require("../models/Usuario");
const bcrypt = require("bcrypt");

exports.formLogin = (req, res) => res.render("login");

exports.login = async (req, res) => {
    const user = await Usuario.findOne({ username: req.body.username });
    if (!user) return res.render("login", { error: "Usuario no existe" });

    const ok = await bcrypt.compare(req.body.password, user.password);
    if (!ok) return res.render("login", { error: "Contraseña incorrecta" });

    req.session.user = { id: user._id, username: user.username };
    res.redirect("/productos");
};

exports.logout = (req, res) => {
    req.session.destroy();
    res.redirect("/login");
};
