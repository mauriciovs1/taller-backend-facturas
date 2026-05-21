// Base de datos temporal en memoria (El arreglo local que venimos trabajando)
let facturasBD = [
    { id: 1, numeroFactura: 'FAC-001', cliente: 'Harold Valencia', total: 150000, estado: 'Pagada' },
    { id: 2, numeroFactura: 'FAC-002', cliente: 'SENA Comercio', total: 85000, estado: 'Pendiente' }
];

// 1. OPERACIÓN: INSERTAR REGISTRO (Crear factura nueva)
export const crearFactura = (req, res) => {
    const { numeroFactura, cliente, total } = req.body;
    
    const nuevaFactura = {
        id: facturasBD.length + 1, // Autoincremental local
        numeroFactura,
        cliente,
        total,
        estado: 'Pendiente' // Estado inicial por defecto
    };
    
    facturasBD.push(nuevaFactura);
    res.status(201).json({ ok: true, mensaje: 'Factura registrada con éxito', data: nuevaFactura });
};

// 2. OPERACIÓN: CONSULTAR INFO ESPECÍFICA (Buscar por ID)
export const consultarFacturaPorId = (req, res) => {
    const { id } = req.params;
    // Buscamos la factura que coincida exactamente con el ID de la URL
    const factura = facturasBD.find(f => f.id === parseInt(id));

    if (!factura) {
        return res.status(404).json({ ok: false, mensaje: 'La factura solicitada no fue localizada' });
    }
    res.status(200).json({ ok: true, data: factura });
};

// 3. OPERACIÓN: ACTUALIZAR REGISTRO (Modificar datos)
export const actualizarFactura = (req, res) => {
    const { id } = req.params;
    const { total, estado } = req.body;
    const factura = facturasBD.find(f => f.id === parseInt(id));

    if (!factura) {
        return res.status(404).json({ ok: false, mensaje: 'No se encontró el registro para actualizar' });
    }

    // Si pasamos un nuevo total o estado en el JSON, se actualiza
    if (total) factura.total = total;
    if (estado) factura.estado = estado;

    res.status(200).json({ ok: true, mensaje: 'Registro de factura modificado correctamente', data: factura });
};