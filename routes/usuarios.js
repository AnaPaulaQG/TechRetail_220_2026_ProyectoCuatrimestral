const express = require('express');
const router = express.Router();
const db = require('../db');

// GET - traer todos los usuarios
router.get('/', (req, res) => {
    db.query('SELECT * FROM usuarios', (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(200).json(result);
    });
});

// POST - agregar usuario
router.post('/', (req, res) => {
    const { Nombre, Email, Contrasena, Tienda } = req.body;
    const query = 'INSERT INTO usuarios (Nombre, Email, Contrasena, Tienda) VALUES (?, ?, ?, ?)';
    db.query(query, [Nombre, Email, Contrasena, Tienda], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({ message: 'Usuario guardado correctamente' });
    });
});

// PUT - modificar usuario
router.put('/:id', (req, res) => {
    const { Nombre, Email, Contrasena, Tienda } = req.body;
    const query = 'UPDATE usuarios SET Nombre=?, Email=?, Contrasena=?, Tienda=? WHERE Id=?';
    db.query(query, [Nombre, Email, Contrasena, Tienda, req.params.id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(200).json({ message: 'Usuario modificado correctamente' });
    });
});

// DELETE - eliminar usuario
router.delete('/:id', (req, res) => {
    db.query('DELETE FROM usuarios WHERE Id=?', [req.params.id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(200).json({ message: 'Usuario eliminado correctamente' });
    });
});

module.exports = router;