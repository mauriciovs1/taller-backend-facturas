import express from 'express';
import facturasRoutes from './routes/facturas.routes.js'; // <- Agregamos esta línea para traer las rutas

const app = express();
const PORT = 3000;

// Middleware obligatorio para que Express entienda el formato JSON
app.use(express.json());

// Conectamos el módulo de facturas a la URL de la API
app.use('/api/facturas', facturasRoutes); // <- Agregamos esta línea

// Ruta de prueba inicial para verificar el servidor
app.get('/', (req, res) => {
    res.send('Servidor de Facturación MAVS - SENA Activo');
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo perfectamente en http://localhost:${PORT}`);
});