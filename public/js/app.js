
// =============================
// ELEMENTOS DEL DOM
// =============================

const productList = document.getElementById('product-list');

const filterButtons = document.querySelectorAll('.filter-btn');


// =============================
// FORMATO DE MONEDA
// =============================

function formatPrice(price) {

    return new Intl.NumberFormat('es-DO', {
        style: 'currency',
        currency: 'DOP'
    }).format(price);

}


// =============================
// NOMBRES DE CATEGORÍAS
// =============================

const categoryNames = {
    tecnologia: 'Tecnología',
    accesorios: 'Accesorios',
    hogar: 'Hogar'
};


// =============================
// MOSTRAR PRODUCTOS
// =============================

function renderProducts(productArray) {

    // Limpiar el catálogo
    productList.innerHTML = '';

    // Verificar si existen productos
    if (productArray.length === 0) {

        productList.innerHTML = `
            <p class="empty-message">
                No hay productos disponibles.
            </p>
        `;

        return;
    }

    // Recorrer los productos
    productArray.forEach(product => {

        const productCard = document.createElement('article');

        productCard.classList.add('product-card');

        productCard.innerHTML = `
            <div class="product-image">

                <svg role="img"
                    aria-label="${product.name}"
                    viewBox="0 0 100 100">

                    <use href="images/products.svg#product-${product.id}">
                    </use>

                </svg>

            </div>

            <div class="product-info">

                <span class="product-category">
                    ${categoryNames[product.category]}
                </span>

                <h3>${product.name}</h3>

                <p class="product-description">
                    ${product.description}
                </p>

                <p class="product-price">
                    ${formatPrice(product.price)}
                </p>

                <button
                    type="button"
                    class="btn btn-primary add-to-cart"
                    data-id="${product.id}">

                    Agregar al carrito

                </button>

            </div>
        `;

        productList.appendChild(productCard);

    });

}


// =============================
// FILTRAR PRODUCTOS
// =============================

function filterProducts(category) {

    if (category === 'todos') {

        renderProducts(products);

        return;
    }

    const filteredProducts = products.filter(product => {

        return product.category === category;

    });

    renderProducts(filteredProducts);

}


// =============================
// EVENTOS DE LOS FILTROS
// =============================

filterButtons.forEach(button => {

    button.addEventListener('click', () => {

        // Quitar la clase active de todos los botones
        filterButtons.forEach(btn => {

            btn.classList.remove('active');

        });

        // Activar el botón seleccionado
        button.classList.add('active');

        // Obtener la categoría seleccionada
        const category = button.dataset.category;

        // Filtrar los productos
        filterProducts(category);

    });

});


// =============================
// INICIALIZAR CATÁLOGO
// =============================

renderProducts(products);
