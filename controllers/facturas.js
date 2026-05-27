import {
  facturasModel,
  crearFactura,
  actualizarFactura,
  eliminarFactura
} from "../models/facturas.js";

// obtener facturas
export const facturas = async (req, res) => {
  const { data, error } = await facturasModel.obtenerTodos();

  if (error) {
    return res.status(500).json({
      error: "Error al obtener los datos"
    });
  }

  return res.status(200).json(data);
};

// crear factura
export const crearFacturas = async (req, res) => {
  const { id_factura, usuarios, detalle_del_pedido, fecha, total, id_del_pedido } = req.body;

  if (!id_factura || !usuarios || !detalle_del_pedido || !fecha || !total || !id_del_pedido) {
    return res.status(400).json({
      error: "Faltan datos requeridos"
    });
  }

  const { data, error } = await crearFactura(
    id_factura,
    usuarios,
    detalle_del_pedido,
    fecha,
    total,
    id_del_pedido
  );

  if (error) {
    return res.status(500).json({
      error: "Error al crear la factura"
    });
  }

  return res.status(201).json({
    mensaje: "Factura creada exitosamente",
    usuario: data
  });
};

// actualizar facturas
export const actualizarFacturas = async (req, res) => {
const { id } = req.params;

const {id_factura, usuarios, detalle_del_pedido, fecha, total, id_del_pedido} = req.body;

  if (!id_factura || !usuarios || !detalle_del_pedido || !fecha || !total || !id_del_pedido) {
    return res.status(400).json({
      error: "Faltan datos requeridos"
    });
  }

  try {
    const { data, error } = await actualizarFactura(
    id_factura,
    usuarios,
    detalle_del_pedido,
    fecha,
    total,
    id_del_pedido
    );

    if (error) {
      return res.status(400).json({
        message: "Error al actualizar al factura",
        error: error.message
      });
    }

    return res.status(200).json({
      message: "Factura actualizada correctamente",
      usuario: data
    });

  } catch (error) {
    return res.status(500).json({
      message: "Error del servidor",
      error: error.message
    });
  }
};

// eliminar facturas
export const eliminarFacturas = async (req, res) => {
  const { id } = req.params;

  try {
    const { data, error } = await eliminarFactura(id);

    if (error) {
      return res.status(400).json({
        message: "Error al eliminar la factura",
        error: error.message
      });
    }

    return res.status(200).json({
      message: "Factura eliminado correctamente",
      usuario: data
    });

  } catch (error) {
    return res.status(500).json({
      message: "Error del servidor",
      error: error.message
    });
  }
};