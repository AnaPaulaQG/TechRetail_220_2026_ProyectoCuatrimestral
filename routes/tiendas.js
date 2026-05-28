const express = require('express');
const router = express.Router();
const db = require('../db');

// GET - traer todas las tiendas
router.get('/', (req, res) => {
    db.query('SELECT * FROM tiendas', (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(200).json(result);
    });
});

// POST - agregar tienda
router.post('/', (req, res) => {
    const { IdTienda, IdUsuarioAdm, Nombre, Url, Estado } = req.body;
    const query = 'INSERT INTO tiendas (IdTienda, IdUsuarioAdm, Nombre, Url, Estado) VALUES (?, ?, ?, ?, ?)';
    db.query(query, [IdTienda, IdUsuarioAdm, Nombre, Url, Estado], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({ message: 'Tienda guardada correctamente' });
    });
});

// PUT - modificar tienda
router.put('/:id', (req, res) => {
    const { IdUsuarioAdm, Nombre, Url, Estado } = req.body;
    const query = 'UPDATE tiendas SET IdUsuarioAdm=?, Nombre=?, Url=?, Estado=? WHERE IdTienda=?';
    db.query(query, [IdUsuarioAdm, Nombre, Url, Estado, req.params.id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(200).json({ message: 'Tienda modificada correctamente' });
    });
});

// DELETE - eliminar tienda
router.delete('/:id', (req, res) => {
    db.query('DELETE FROM tiendas WHERE IdTienda=?', [req.params.id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(200).json({ message: 'Tienda eliminada correctamente' });
    });
});

module.exports = router;