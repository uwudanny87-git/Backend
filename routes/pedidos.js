// importamos Router de express
import { Router } from "express";

import {
  pedidos,
  crearPedidos,
  actualizarPedidos,
  eliminarPedidos
} from "../controllers/pedidos.js";

// creamos el router
const router = Router();

// definimos las rutas
router.get("/", pedidos);

router.post("/crear", crearPedidos);

router.put("/actualizar/:id", actualizarPedidos);

router.delete("/eliminar/:id", eliminarPedidos);

export default router;