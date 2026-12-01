
// Catálogo de productos de MiniStore

const products = [
    {
        id: 1,
        name: "Auriculares Bluetooth",
        category: "tecnologia",
        price: 1500,
        image: "🎧",
        description: "Auriculares inalámbricos de alta calidad."
    },
    {
        id: 2,
        name: "Teclado mecánico",
        category: "tecnologia",
        price: 2000,
        image: "⌨️",
        description: "Teclado ideal para trabajar y jugar."
    },
    {
        id: 3,
        name: "Mouse gamer",
        category: "tecnologia",
        price: 850,
        image: "🖱️",
        description: "Mouse ergonómico de alta precisión."
    },
    {
        id: 4,
        name: "Mochila",
        category: "accesorios",
        price: 1200,
        image: "🎒",
        description: "Mochila cómoda para uso diario."
    },
    {
        id: 5,
        name: "Reloj digital",
        category: "accesorios",
        price: 950,
        image: "⌚",
        description: "Reloj moderno y resistente."
    },
    {
        id: 6,
        name: "Lámpara LED",
        category: "hogar",
        price: 750,
        image: "💡",
        description: "Iluminación ideal para tu escritorio."
    },
    {
        id: 7,
        name: "Taza de cerámica",
        category: "hogar",
        price: 350,
        image: "☕",
        description: "Taza perfecta para tus bebidas favoritas."
    },
    {
        id: 8,
        name: "Altavoz portátil",
        category: "tecnologia",
        price: 1800,
        image: "🔊",
        description: "Disfruta tu música en cualquier lugar."
    }
];

// Permitir utilizar el catálogo desde Node.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = products;
}