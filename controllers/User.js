import {
  UserModel,
  crearUser,
  actualizarUser,
  eliminarUser
} from "../models/User.js";

// obtener usuarios
export const usuarios = async (req, res) => {
  const { data, error } = await UserModel.obtenerTodos();

  if (error) {
    return res.status(500).json({
      error: "Error al obtener los datos"
    });
  }

  return res.status(200).json(data);
};

// crear usuario
export const crearUsuarios = async (req, res) => {
  const { id, nombre, email, rol } = req.body;

  if (!id || !nombre || !email || !rol) {
    return res.status(400).json({
      error: "Faltan datos requeridos"
    });
  }

  const { data, error } = await crearUser(
    id,
    nombre,
    email,
    rol
  );

  if (error) {
    return res.status(500).json({
      error: "Error al crear el usuario"
    });
  }

  return res.status(201).json({
    mensaje: "Usuario creado exitosamente",
    usuario: data
  });
};

// actualizar usuario
export const actualizarUsuarios = async (req, res) => {
  const { id } = req.params;
  const { nombre, email, rol } = req.body;

  if (!nombre || !email || !rol) {
    return res.status(400).json({
      error: "Faltan datos requeridos"
    });
  }

  try {
    const { data, error } = await actualizarUser(
      id,
      nombre,
      email,
      rol
    );

    if (error) {
      return res.status(400).json({
        message: "Error al actualizar el usuario",
        error: error.message
      });
    }

    return res.status(200).json({
      message: "Usuario actualizado correctamente",
      usuario: data
    });

  } catch (error) {
    return res.status(500).json({
      message: "Error del servidor",
      error: error.message
    });
  }
};

// eliminar usuario
export const eliminarUsuarios = async (req, res) => {
  const { id } = req.params;

  try {
    const { data, error } = await eliminarUser(id);

    if (error) {
      return res.status(400).json({
        message: "Error al eliminar el usuario",
        error: error.message
      });
    }

    return res.status(200).json({
      message: "Usuario eliminado correctamente",
      usuario: data
    });

  } catch (error) {
    return res.status(500).json({
      message: "Error del servidor",
      error: error.message
    });
  }
};