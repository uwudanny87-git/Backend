// importamos Router de express
import { Router } from "express";

import {
  usuarios,
  crearUsuarios,
  actualizarUsuarios,
  eliminarUsuarios
} from "../controllers/User.js";

// creamos el router
const router = Router();

// definimos las rutas
router.get("/", usuarios);

router.post("/crear", crearUsuarios);

router.put("/actualizar/:id", actualizarUsuarios);

router.delete("/eliminar/:id", eliminarUsuarios);

export default router;