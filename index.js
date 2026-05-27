import express from "express";
import dotenv from "dotenv";

import { conectaDB } from "./db/db.js";

import userRoutes from "./routes/User.js";
import PedidosRoutes from "./routes/pedidos.js";
import FacturasRoutes from "./routes/facturas.js";

dotenv.config();

conectaDB();

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    mensaje: "Bienvenido a mi clase de express",
    estado: "En linea",
    version: "1.0.0"
  });
});

// rutas usuarios
app.use("/usuarios1", userRoutes);

// rutas pedidos
app.use("/pedidos", PedidosRoutes);

//rutas facturas
app.use("/facturas", FacturasRoutes);
const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Servidor escuchando en el puerto ${PORT}`);
});