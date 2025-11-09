const express = require("express");
const router = express.Router();

router.get("/chat", (req, res) => {
    if (!req.session.user) return res.redirect("/login");
    res.render("chat", { user: req.session.user });
});

module.exports = router;
