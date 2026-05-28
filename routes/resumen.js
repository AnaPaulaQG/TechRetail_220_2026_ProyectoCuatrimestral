const express = require('express');
const router = express.Router();
const db = require('../db');

// GET - calcular resumen
router.get('/', (req, res) => {
    const queries = {
        totalComercios: 'SELECT COUNT(*) as total FROM comercios',
        totalVentas: 'SELECT COUNT(*) as total FROM ventas',
        ventasAprobadas: "SELECT COUNT(*) as total FROM ventas WHERE Estado_de_Pago = 'Aprobado'",
        ingresosTotales: 'SELECT SUM(Monto) as total FROM ventas'
    };

    db.query(queries.totalComercios, (err, r1) => {
        db.query(queries.totalVentas, (err, r2) => {
            db.query(queries.ventasAprobadas, (err, r3) => {
                db.query(queries.ingresosTotales, (err, r4) => {
                    res.status(200).json({
                        Total_Comercios: r1[0].total,
                        Total_Ventas: r2[0].total,
                        Ventas_Aprobadas: r3[0].total,
                        Ingresos_Totales: r4[0].total
                    });
                });
            });
        });
    });
});

module.exports = router;