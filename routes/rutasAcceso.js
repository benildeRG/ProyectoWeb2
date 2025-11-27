const express = require('express');
const router = express.Router();
const db = require('../db/config');

// IR AL LOGIN
router.get('/', (req, res) => {
    res.redirect('/login');
});

// MOSTRAR LOGIN
router.get('/login', (req, res) => {
    res.render('login', { error: null });
});

// PROCESAR LOGIN
router.post('/login', (req, res) => {
    const { username, contrasena } = req.body;

    const sql = 'SELECT * FROM usuario WHERE username = ? AND contrasena = ?';

    db.query(sql, [username, contrasena], (err, result) => {
        if (err) return res.render('login', { error: 'Error en el servidor' });

        if (result.length === 0) {
            return res.render('login', { error: 'Usuario o contraseña incorrectos' });
        }

        // GUARDAR SESIÓN
        req.session.usuario = {
            id: result[0].id,
            nombre: result[0].nombre,
            username: result[0].username
        };

        res.redirect('/lista');
    });
});

// MOSTRAR REGISTRO
router.get('/registro', (req, res) => {
    res.render('registro', { error: null });
});

// PROCESAR REGISTRO
router.post('/registro', (req, res) => {
    const { nombre, username, contrasena } = req.body;

    if (!nombre || !username || !contrasena) {
        return res.render('registro', { error: 'Todos los campos son obligatorios' });
    }

    const sql = 'INSERT INTO usuario (nombre, username, contrasena) VALUES (?, ?, ?)';

    db.query(sql, [nombre, username, contrasena], (err) => {
        if (err) {
            if (err.code === 'ER_DUP_ENTRY') {
                return res.render('registro', { error: 'El usuario ya existe' });
            }
            return res.render('registro', { error: 'Error al registrar usuario' });
        }

        res.redirect('/login');
    });
});

// CERRAR SESIÓN
router.get('/logout', (req, res) => {
    req.session.destroy(() => {
        res.redirect('/login');
    });
});

module.exports = router;
