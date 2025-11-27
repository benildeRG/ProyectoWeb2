const express = require('express');
const path = require('path');
const session = require('express-session');
require('dotenv').config();

const app = express();
const db = require('./db/config');

// CONFIGURACIONES
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// MIDDLEWARES
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

app.use(session({
    secret: 'clave_secreta',
    resave: false,
    saveUninitialized: false
}));

// Guardar usuario en las vistas
app.use((req, res, next) => {
    res.locals.usuario = req.session.usuario || null;
    next();
});

// RUTAS
app.use('/', require('./routes/rutasAcceso'));
app.use('/lista', require('./routes/rutasLista'));

// INICIAR SERVIDOR
app.listen(process.env.PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${process.env.PORT}`);
});
