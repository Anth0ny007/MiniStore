
// Importar las dependencias
const express = require('express');
const path = require('path');

// Crear la aplicación Express
const app = express();

// Configurar el puerto
const PORT = process.env.PORT || 3000;

// Permitir recibir datos en formato JSON
app.use(express.json());

// Servir los archivos públicos
app.use(express.static(path.join(__dirname, 'public')));

// Ruta para verificar el estado del servidor
app.get('/api/health', (req, res) => {
    res.status(200).json({
        status: 'ok',
        application: 'MiniStore'
    });
});

// Iniciar el servidor
app.listen(PORT, '0.0.0.0', () => {
    console.log(`MiniStore ejecutándose en el puerto ${PORT}`);
});
