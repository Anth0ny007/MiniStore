
// =============================
// ELEMENTOS DEL DOM
// =============================

const orderForm = document.getElementById('order-form');

const orderMessage = document.getElementById('order-message');

const submitOrderButton = document.getElementById('submit-order');


// =============================
// MOSTRAR MENSAJES
// =============================

function showOrderMessage(message, type) {

    orderMessage.hidden = false;

    orderMessage.className = `order-message ${type}`;

    orderMessage.textContent = message;

}


// =============================
// PROCESAR FORMULARIO
// =============================

orderForm.addEventListener('submit', async event => {

    // Evitar que la página se recargue
    event.preventDefault();

    // Limpiar mensajes anteriores
    orderMessage.hidden = true;

    // Validar carrito
    if (cart.length === 0) {

        showOrderMessage(
            'Debes agregar productos al carrito.',
            'error'
        );

        return;

    }

    // Obtener datos del formulario
    const name = document
        .getElementById('customer-name')
        .value.trim();

    const email = document
        .getElementById('customer-email')
        .value.trim();

    const address = document
        .getElementById('customer-address')
        .value.trim();

    // Preparar información del pedido
    const orderData = {

        name: name,

        email: email,

        address: address,

        items: cart.map(item => ({
            productId: item.productId,
            quantity: item.quantity
        }))

    };

    // Deshabilitar el botón durante la solicitud
    submitOrderButton.disabled = true;

    submitOrderButton.textContent = 'Procesando pedido...';

    try {

        // Enviar pedido al servidor
        const response = await fetch('/api/orders', {

            method: 'POST',

            headers: {
                'Content-Type': 'application/json'
            },

            body: JSON.stringify(orderData)

        });

        // Obtener respuesta JSON
        const data = await response.json();

        // Verificar si ocurrió un error
        if (!response.ok) {

            throw new Error(
                data.message || 'No se pudo procesar el pedido.'
            );

        }

        // Mostrar confirmación
        showOrderMessage(

            `¡Pedido realizado correctamente!

Gracias, ${data.order.customer}.

Número de pedido: ${data.order.id}

Total: ${formatPrice(data.order.total)}

Tu compra ha sido simulada exitosamente.`,

            'success'

        );

        // Limpiar carrito
        cart = [];

        updateCart();

        // Limpiar formulario
        orderForm.reset();

    } catch (error) {

        showOrderMessage(

            error.message || 'Error de conexión con el servidor.',

            'error'

        );

    } finally {

        // Habilitar nuevamente el botón
        submitOrderButton.disabled = false;

        submitOrderButton.textContent = 'Confirmar pedido';

    }

});
