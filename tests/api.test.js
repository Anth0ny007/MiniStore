
const { test, before, after } = require('node:test');

const assert = require('node:assert/strict');

const app = require('../server.js');

let server;
let baseURL;


// =============================
// INICIAR SERVIDOR DE PRUEBAS
// =============================

before(async () => {

    await new Promise((resolve, reject) => {

        server = app.listen(0, '127.0.0.1', resolve);

        server.once('error', reject);

    });

    const port = server.address().port;

    baseURL = `http://127.0.0.1:${port}`;

});


// =============================
// CERRAR SERVIDOR DE PRUEBAS
// =============================

after(async () => {

    if (server) {

        await new Promise((resolve, reject) => {

            server.close(error => {

                if (error) {
                    reject(error);
                } else {
                    resolve();
                }

            });

        });

    }

});


// =============================
// DATOS DE PRUEBA
// =============================

function createValidOrder() {

    return {
        name: 'Cliente de Prueba',
        email: 'cliente@example.com',
        address: 'Calle de Prueba 123',
        items: [
            {
                productId: 1,
                quantity: 2
            },
            {
                productId: 3,
                quantity: 1
            }
        ]
    };

}


// =============================
// ENVIAR PEDIDOS
// =============================

async function sendOrder(order) {

    return fetch(`${baseURL}/api/orders`, {

        method: 'POST',

        headers: {
            'Content-Type': 'application/json'
        },

        body: JSON.stringify(order)

    });

}


// =============================
// PRUEBA 1: PÁGINA PRINCIPAL
// =============================

test('La pagina principal responde correctamente', async () => {

    const response = await fetch(baseURL);

    const html = await response.text();

    assert.equal(response.status, 200);

    assert.ok(html.includes('MiniStore'));

});


// =============================
// PRUEBA 2: ESTADO DE LA API
// =============================

test('La API health devuelve estado ok', async () => {

    const response = await fetch(`${baseURL}/api/health`);

    const data = await response.json();

    assert.equal(response.status, 200);

    assert.equal(data.status, 'ok');

    assert.equal(data.application, 'MiniStore');

});


// =============================
// PRUEBA 3: PEDIDO VÁLIDO
// =============================

test('Procesar un pedido valido', async () => {

    const response = await sendOrder(createValidOrder());

    const data = await response.json();

    assert.equal(response.status, 201);

    assert.equal(data.order.status, 'simulated');

    assert.ok(data.order.id.startsWith('MS-'));

    assert.equal(data.order.items.length, 2);

});


// =============================
// PRUEBA 4: CALCULAR TOTAL
// =============================

test('Calcular correctamente el total del pedido', async () => {

    const response = await sendOrder(createValidOrder());

    const data = await response.json();

    assert.equal(response.status, 201);

    assert.equal(data.order.total, 3850);

});


// =============================
// PRUEBA 5: CARRITO VACÍO
// =============================

test('Rechazar pedidos con carrito vacio', async () => {

    const order = createValidOrder();

    order.items = [];

    const response = await sendOrder(order);

    assert.equal(response.status, 400);

});


// =============================
// PRUEBA 6: CORREO INVÁLIDO
// =============================

test('Rechazar correos invalidos', async () => {

    const order = createValidOrder();

    order.email = 'correo-invalido';

    const response = await sendOrder(order);

    assert.equal(response.status, 400);

});


// =============================
// PRUEBA 7: PRODUCTO INEXISTENTE
// =============================

test('Rechazar productos inexistentes', async () => {

    const order = createValidOrder();

    order.items = [
        {
            productId: 9999,
            quantity: 1
        }
    ];

    const response = await sendOrder(order);

    assert.equal(response.status, 400);

});


// =============================
// PRUEBA 8: CANTIDAD NEGATIVA
// =============================

test('Rechazar cantidades negativas', async () => {

    const order = createValidOrder();

    order.items[0].quantity = -5;

    const response = await sendOrder(order);

    assert.equal(response.status, 400);

});


// =============================
// PRUEBA 9: NOMBRE VACÍO
// =============================

test('Rechazar pedidos sin nombre', async () => {

    const order = createValidOrder();

    order.name = '';

    const response = await sendOrder(order);

    assert.equal(response.status, 400);

});


// =============================
// PRUEBA 10: PRECIOS MANIPULADOS
// =============================

test('Ignorar precios manipulados por el cliente', async () => {

    const order = createValidOrder();

    order.items[0].price = 1;

    order.total = 1;

    const response = await sendOrder(order);

    const data = await response.json();

    assert.equal(response.status, 201);

    assert.equal(data.order.total, 3850);

});
