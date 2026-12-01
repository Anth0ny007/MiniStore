
const express = require('express');
const path = require('path');
const crypto = require('crypto');

// Importar el catálogo
const products = require('./public/js/products.js');

const app = express();

const PORT = process.env.PORT || 3000;

// Configuración del servidor
app.use(express.json({ limit: '20kb' }));

app.use(express.static(path.join(__dirname, 'public')));


// =============================
// ESTADO DEL SERVIDOR
// =============================

app.get('/api/health', (req, res) => {

    res.status(200).json({
        status: 'ok',
        application: 'MiniStore'
    });

});


// =============================
// PROCESAR PEDIDOS
// =============================

app.post('/api/orders', (req, res) => {

    const { name, email, address, items } = req.body || {};

    // Validar nombre
    if (
        typeof name !== 'string' ||
        name.trim().length < 3 ||
        name.trim().length > 100
    ) {

        return res.status(400).json({
            message: 'Introduce un nombre válido.'
        });

    }

    // Validar correo electrónico
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (
        typeof email !== 'string' ||
        email.length > 254 ||
        !emailRegex.test(email.trim())
    ) {

        return res.status(400).json({
            message: 'Introduce un correo electrónico válido.'
        });

    }

    // Validar dirección
    if (
        typeof address !== 'string' ||
        address.trim().length < 5 ||
        address.trim().length > 250
    ) {

        return res.status(400).json({
            message: 'Introduce una dirección válida.'
        });

    }

    // Validar carrito
    if (
        !Array.isArray(items) ||
        items.length === 0 ||
        items.length > products.length
    ) {

        return res.status(400).json({
            message: 'El carrito está vacío o no es válido.'
        });

    }

    let total = 0;

    const orderItems = [];
    const usedIds = new Set();

    // Validar cada producto
    for (const item of items) {

        if (
            !item ||
            !Number.isInteger(item.productId) ||
            !Number.isSafeInteger(item.quantity) ||
            item.quantity <= 0 ||
            item.quantity > 999 ||
            usedIds.has(item.productId)
        ) {

            return res.status(400).json({
                message: 'Los productos o cantidades no son válidos.'
            });

        }

        const product = products.find(
            p => p.id === item.productId
        );

        if (!product) {

            return res.status(400).json({
                message: 'Uno de los productos no existe.'
            });

        }

        usedIds.add(item.productId);

        const subtotal = product.price * item.quantity;

        total += subtotal;

        orderItems.push({
            productId: product.id,
            name: product.name,
            price: product.price,
            quantity: item.quantity,
            subtotal: subtotal
        });

    }

    // Generar pedido simulado
    const order = {

        id: `MS-${crypto.randomUUID()}`,

        customer: name.trim(),

        items: orderItems,

        total: total,

        date: new Date().toISOString(),

        status: 'simulated'

    };

    // Responder al navegador
    return res.status(201).json({

        message: 'Pedido simulado correctamente.',

        order: order

    });

});


// =============================
// INICIAR SERVIDOR
// =============================

if (require.main === module) {

    app.listen(PORT, '0.0.0.0', () => {

        console.log(
            `MiniStore ejecutándose en el puerto ${PORT}`
        );

    });

}

// Exportar la aplicación para las pruebas
module.exports = app;
