const express = require('express');
const router = express.Router();
const db = require('../db');

// GET - traer todos los comercios
router.get('/', (req, res) => {
    db.query('SELECT * FROM comercios', (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(200).json(result);
    });
});

// POST - agregar comercio
router.post('/', (req, res) => {
    const { Nombre_Comercio, Rubro, Email, Telefono, Plan, Fecha } = req.body;
    const query = 'INSERT INTO comercios (Nombre_Comercio, Rubro, Email, Telefono, Plan, Fecha) VALUES (?, ?, ?, ?, ?, ?)';
    db.query(query, [Nombre_Comercio, Rubro, Email, Telefono, Plan, Fecha], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({ message: 'Comercio guardado correctamente' });
    });
});

// PUT - modificar comercio
router.put('/:id', (req, res) => {
    const { Nombre_Comercio, Rubro, Email, Telefono, Plan, Fecha } = req.body;
    const query = 'UPDATE comercios SET Nombre_Comercio=?, Rubro=?, Email=?, Telefono=?, Plan=?, Fecha=? WHERE Id_Comercios=?';
    db.query(query, [Nombre_Comercio, Rubro, Email, Telefono, Plan, Fecha, req.params.id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(200).json({ message: 'Comercio modificado correctamente' });
    });
});

// DELETE - eliminar comercio
router.delete('/:id', (req, res) => {
    db.query('DELETE FROM comercios WHERE Id_Comercios=?', [req.params.id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(200).json({ message: 'Comercio eliminado correctamente' });
    });
});

module.exports = router;