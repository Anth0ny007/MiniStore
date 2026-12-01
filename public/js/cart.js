
// =============================
// ELEMENTOS DEL DOM
// =============================

const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const cartCount = document.getElementById('cart-count');

const CART_KEY = 'ministore-cart';


// =============================
// RECUPERAR CARRITO
// =============================

function loadCart() {

    try {

        const savedCart = localStorage.getItem(CART_KEY);

        if (!savedCart) {
            return [];
        }

        const data = JSON.parse(savedCart);

        if (!Array.isArray(data)) {
            return [];
        }

        return data.filter(item =>
            item &&
            products.some(p => p.id === item.productId) &&
            Number.isSafeInteger(item.quantity) &&
            item.quantity > 0
        );

    } catch (error) {

        console.error('Error al recuperar el carrito:', error);

        return [];

    }

}

let cart = loadCart();


// =============================
// GUARDAR CARRITO
// =============================

function saveCart() {

    try {

        localStorage.setItem(
            CART_KEY,
            JSON.stringify(cart)
        );

    } catch (error) {

        console.error('No se pudo guardar el carrito:', error);

    }

}


// =============================
// AGREGAR PRODUCTO
// =============================

function addToCart(productId) {

    const product = products.find(p => p.id === productId);

    if (!product) {
        return;
    }

    const existingItem = cart.find(
        item => item.productId === productId
    );

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            productId: productId,
            quantity: 1
        });

    }

    updateCart();

}


// =============================
// MODIFICAR CANTIDAD
// =============================

function changeQuantity(productId, amount) {

    const item = cart.find(
        item => item.productId === productId
    );

    if (!item) {
        return;
    }

    item.quantity += amount;

    if (item.quantity <= 0) {

        removeFromCart(productId);

        return;

    }

    updateCart();

}


// =============================
// ELIMINAR PRODUCTO
// =============================

function removeFromCart(productId) {

    cart = cart.filter(
        item => item.productId !== productId
    );

    updateCart();

}


// =============================
// CALCULAR TOTAL
// =============================

function calculateTotal() {

    return cart.reduce((total, item) => {

        const product = products.find(
            p => p.id === item.productId
        );

        return total + (
            product ? product.price * item.quantity : 0
        );

    }, 0);

}


// =============================
// CALCULAR CANTIDAD TOTAL
// =============================

function calculateCartCount() {

    return cart.reduce((total, item) => {

        return total + item.quantity;

    }, 0);

}


// =============================
// MOSTRAR CARRITO
// =============================

function renderCart() {

    cartItems.innerHTML = '';

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p class="empty-message">
                Tu carrito está vacío.
            </p>
        `;

    } else {

        cart.forEach(item => {

            const product = products.find(
                p => p.id === item.productId
            );

            if (!product) {
                return;
            }

            const subtotal = product.price * item.quantity;

            const cartItem = document.createElement('article');

            cartItem.classList.add('cart-item');

            cartItem.innerHTML = `
                <div class="cart-product-image">
                    ${product.image}
                </div>

                <div class="cart-product-info">

                    <h3>${product.name}</h3>

                    <p>${formatPrice(product.price)} por unidad</p>

                </div>

                <div class="quantity-controls">

                    <button
                        type="button"
                        class="quantity-btn"
                        data-action="decrease"
                        data-id="${product.id}"
                        aria-label="Disminuir cantidad">
                        −
                    </button>

                    <span>${item.quantity}</span>

                    <button
                        type="button"
                        class="quantity-btn"
                        data-action="increase"
                        data-id="${product.id}"
                        aria-label="Aumentar cantidad">
                        +
                    </button>

                </div>

                <strong class="cart-subtotal">
                    ${formatPrice(subtotal)}
                </strong>

                <button
                    type="button"
                    class="remove-btn"
                    data-action="remove"
                    data-id="${product.id}">

                    Eliminar

                </button>
            `;

            cartItems.appendChild(cartItem);

        });

    }

    cartTotal.textContent = formatPrice(calculateTotal());

    cartCount.textContent = calculateCartCount();

}


// =============================
// ACTUALIZAR CARRITO
// =============================

function updateCart() {

    saveCart();

    renderCart();

}


// =============================
// EVENTOS DEL CATÁLOGO
// =============================

productList.addEventListener('click', event => {

    const button = event.target.closest('.add-to-cart');

    if (!button) {
        return;
    }

    const productId = Number(button.dataset.id);

    addToCart(productId);

    // Mostrar confirmación visual
    button.textContent = '✓ Agregado';

    setTimeout(() => {

        button.textContent = 'Agregar al carrito';

    }, 800);

});


// =============================
// EVENTOS DEL CARRITO
// =============================

cartItems.addEventListener('click', event => {

    const button = event.target.closest('button[data-action]');

    if (!button) {
        return;
    }

    const productId = Number(button.dataset.id);

    const action = button.dataset.action;

    if (action === 'increase') {

        changeQuantity(productId, 1);

    } else if (action === 'decrease') {

        changeQuantity(productId, -1);

    } else if (action === 'remove') {

        removeFromCart(productId);

    }

});


// =============================
// INICIALIZAR CARRITO
// =============================

renderCart();
