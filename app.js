const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const MongoStore = require("connect-mongo");
const path = require("path");
const hbs = require("hbs");

const app = express();

mongoose.connect("mongodb://localhost:27017/inventario")
    .then(()=> console.log("MongoDB conectado"))
    .catch(err => console.error("Error MongoDB:", err));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(session({
    secret: "",
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({ mongoUrl: "mongodb://localhost:27017/inventario" })
}));

app.use(express.static(path.join(__dirname, "public")));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.set("view engine", "hbs");
hbs.registerPartials(path.join(__dirname, "views/partials"));

// Rutas
app.use("/", require("./routes/productRoutes"));
app.use("/", require("./routes/authRoutes"));
app.use("/", require("./routes/chatRoutes"));

const server = app.listen(3000, () => console.log("Servidor en http://localhost:3000"));

const io = require("socket.io")(server);

io.on("connection", (socket) => {
    console.log("Usuario conectado al chat");

    socket.on("mensaje", (msg)=>{
        io.emit("mensaje", msg);
    });
});
