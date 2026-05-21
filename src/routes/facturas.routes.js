import { Router } from 'express';
import { crearFactura, consultarFacturaPorId, actualizarFactura } from '../controllers/facturas.controller.js';

const router = Router();

// Aquí definimos las 3 operaciones del CRUD que revisamos esta tarde:
router.post('/', crearFactura);                // 1. Insertar registro
router.get('/:id', consultarFacturaPorId);      // 2. Consultar info específica por ID
router.put('/:id', actualizarFactura);          // 3. Actualizar registro por ID

export default router;