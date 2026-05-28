const express = require('express');
const router = express.Router();
const db = require('../db');

// GET - traer todos los envios
router.get('/', (req, res) => {
    db.query('SELECT * FROM envios', (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(200).json(result);
    });
});

// POST - agregar envio
router.post('/', (req, res) => {
    const { ID_Envio, ID_Venta, Direccion, Empresa, EstadoEnvio } = req.body;
    const query = 'INSERT INTO envios (ID_Envio, ID_Venta, Direccion, Empresa, EstadoEnvio) VALUES (?, ?, ?, ?, ?)';
    db.query(query, [ID_Envio, ID_Venta, Direccion, Empresa, EstadoEnvio], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({ message: 'Envio guardado correctamente' });
    });
});

// PUT - modificar envio
router.put('/:id', (req, res) => {
    const { ID_Venta, Direccion, Empresa, EstadoEnvio } = req.body;
    const query = 'UPDATE envios SET ID_Venta=?, Direccion=?, Empresa=?, EstadoEnvio=? WHERE ID_Envio=?';
    db.query(query, [ID_Venta, Direccion, Empresa, EstadoEnvio, req.params.id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(200).json({ message: 'Envio modificado correctamente' });
    });
});

// DELETE - eliminar envio
router.delete('/:id', (req, res) => {
    db.query('DELETE FROM envios WHERE ID_Envio=?', [req.params.id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(200).json({ message: 'Envio eliminado correctamente' });
    });
});

module.exports = router;