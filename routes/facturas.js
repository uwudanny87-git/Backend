// importamos Router de express
import { Router } from "express";

import {
  facturas,
  crearFacturas,
  actualizarFacturas,
  eliminarFacturas
} from "../controllers/facturas.js";

// creamos el router
const router = Router();

// definimos las rutas
router.get("/", facturas);

router.post("/crear", crearFacturas);

router.put("/actualizar/:id", actualizarFacturas);

router.delete("/eliminar/:id", eliminarFacturas);

export default router;