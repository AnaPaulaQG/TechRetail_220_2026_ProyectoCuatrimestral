const express = require('express');
const router = express.Router();
const db = require('../db');

// GET - traer todas las ventas
router.get('/', (req, res) => {
    db.query('SELECT * FROM ventas', (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(200).json(result);
    });
});

// POST - agregar venta
router.post('/', (req, res) => {
    const { ID_Venta, ID_Tienda, Cliente, Producto, Monto, Medio_de_Pago, Estado_de_Pago, Fecha } = req.body;
    const query = 'INSERT INTO ventas (ID_Venta, ID_Tienda, Cliente, Producto, Monto, Medio_de_Pago, Estado_de_Pago, Fecha) VALUES (?, ?, ?, ?, ?, ?, ?, ?)';
    db.query(query, [ID_Venta, ID_Tienda, Cliente, Producto, Monto, Medio_de_Pago, Estado_de_Pago, Fecha], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({ message: 'Venta guardada correctamente' });
    });
});

// PUT - modificar venta
router.put('/:id', (req, res) => {
    const { ID_Tienda, Cliente, Producto, Monto, Medio_de_Pago, Estado_de_Pago, Fecha } = req.body;
    const query = 'UPDATE ventas SET ID_Tienda=?, Cliente=?, Producto=?, Monto=?, Medio_de_Pago=?, Estado_de_Pago=?, Fecha=? WHERE ID_Venta=?';
    db.query(query, [ID_Tienda, Cliente, Producto, Monto, Medio_de_Pago, Estado_de_Pago, Fecha, req.params.id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(200).json({ message: 'Venta modificada correctamente' });
    });
});

// DELETE - eliminar venta
router.delete('/:id', (req, res) => {
    db.query('DELETE FROM ventas WHERE ID_Venta=?', [req.params.id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(200).json({ message: 'Venta eliminada correctamente' });
    });
});

module.exports = router;