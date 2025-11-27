const express = require('express');
const router = express.Router();
const db = require('../db/config');

// PROTEGER RUTAS
function proteger(req, res, next) {
    if (!req.session.usuario) return res.redirect('/login');
    next();
}

// MOSTRAR LISTA
router.get('/', proteger, (req, res) => {
    const sql = 'SELECT * FROM lista WHERE usuario_id = ? ORDER BY id DESC';

    db.query(sql, [req.session.usuario.id], (err, registros) => {
        if (err) return res.send('Error al obtener la lista');

        res.render('lista', { registros });
    });
});

// AGREGAR REGISTRO
router.post('/agregar', proteger, (req, res) => {
    const { titulo, descripcion } = req.body;

    const sql = 'INSERT INTO lista (titulo, descripcion, usuario_id) VALUES (?, ?, ?)';

    db.query(sql, [titulo, descripcion, req.session.usuario.id], (err) => {
        if (err) return res.send('Error al agregar registro');

        res.redirect('/lista');
    });
});

// EDITAR REGISTRO
router.post('/editar/:id', proteger, (req, res) => {
    const { titulo, descripcion } = req.body;
    const { id } = req.params;

    const sql = 'UPDATE lista SET titulo = ?, descripcion = ? WHERE id = ? AND usuario_id = ?';

    db.query(sql, [titulo, descripcion, id, req.session.usuario.id], (err) => {
        if (err) return res.send('Error al editar registro');

        res.redirect('/lista');
    });
});

// ELIMINAR REGISTRO
router.post('/eliminar/:id', proteger, (req, res) => {
    const { id } = req.params;

    const sql = 'DELETE FROM lista WHERE id = ? AND usuario_id = ?';

    db.query(sql, [id, req.session.usuario.id], (err) => {
        if (err) return res.send('Error al eliminar registro');

        res.redirect('/lista');
    });
});

module.exports = router;
