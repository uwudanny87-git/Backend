import {
  PedidosModel,
  crearPedido,
  actualizarPedido,
  eliminarPedido
} from "../models/pedidos.js";

// obtener pedidos
export const pedidos = async (req, res) => {
  const { data, error } = await PedidosModel.obtenerTodos();

  if (error) {
    return res.status(500).json({
      error: "Error al obtener los datos"
    });
  }

  return res.status(200).json(data);
};

// crear pedido
export const crearPedidos = async (req, res) => {
  const { id,nombre_producto,detalle_producto,precio_producto, fecha_producto,usuario_id } = req.body;

  if (!id || !nombre_producto || !detalle_producto || !precio_producto || !fecha_producto || !usuario_id) {
    return res.status(400).json({
      error: "Faltan datos requeridos"
    });
  }

  const { data, error } = await crearPedido(
    id,
    nombre_producto,
    detalle_producto,
    precio_producto,
    fecha_producto,
    usuario_id
  );

  if (error) {
    return res.status(500).json({
      error: "Error al crear el pedido"
    });
  }

  return res.status(201).json({
    mensaje: "Pedido creado exitosamente",
    usuario: data
  });
};

// actualizar pedido
export const actualizarPedidos = async (req, res) => {
const { id } = req.params;

const {
  nombre_producto,
  detalle_producto,
  precio_producto,
  fecha_producto,
  usuario_id
} = req.body;

  if (!id || !nombre_producto || !detalle_producto || !precio_producto || !fecha_producto || !usuario_id) {
    return res.status(400).json({
      error: "Faltan datos requeridos"
    });
  }

  try {
    const { data, error } = await actualizarPedido(
    id,
    nombre_producto,
    detalle_producto,
    precio_producto,
    fecha_producto,
    usuario_id
    );

    if (error) {
      return res.status(400).json({
        message: "Error al actualizar el pedido",
        error: error.message
      });
    }

    return res.status(200).json({
      message: "Pedido actualizado correctamente",
      usuario: data
    });

  } catch (error) {
    return res.status(500).json({
      message: "Error del servidor",
      error: error.message
    });
  }
};

// eliminar pedido
export const eliminarPedidos = async (req, res) => {
  const { id } = req.params;

  try {
    const { data, error } = await eliminarPedido(id);

    if (error) {
      return res.status(400).json({
        message: "Error al eliminar el pedido",
        error: error.message
      });
    }

    return res.status(200).json({
      message: "Pedido eliminado correctamente",
      usuario: data
    });

  } catch (error) {
    return res.status(500).json({
      message: "Error del servidor",
      error: error.message
    });
  }
};