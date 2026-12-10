// ─────────────────────────────────────────────
// PASO 1: Traer las herramientas (librerías)
// ─────────────────────────────────────────────
const express = require("express"); // para crear el servidor
const mongoose = require("mongoose"); // para conectarse a MongoDB
const morgan = require("morgan"); // para ver en consola cada solicitud

// ─────────────────────────────────────────────
// PASO 2: Crear la app (abrir el restaurante)
// ─────────────────────────────────────────────
const app = express();

// ─────────────────────────────────────────────
// PASO 3: Configurar la app (middlewares)
// ─────────────────────────────────────────────
app.use(morgan("dev")); // muestra en consola: GET /api/players 200 ...
app.use(express.json()); // traduce el JSON que llega en las solicitudes

// ─────────────────────────────────────────────
// PASO 4: Conectarse a MongoDB (la cocina)
// ─────────────────────────────────────────────
mongoose
  .connect("mongodb://localhost:27017/mundial2018") // ← nombre de la base
  .then(() => console.log("Conexión exitosa a MongoDB"))
  .catch((error) => console.log("Error al conectar:", error.message));

// Rutas de la API
app.use("/api/players", require("./routes/playerRoutes"));
app.use("/api/teams", require("./routes/teamRoutes"));
app.use("/api/matches", require("./routes/matchRoutes"));

// Una ruta de prueba, para ver que el servidor responde
app.get("/", (req, res) => {
  res.json({
    mensaje: "API del Mundial 2018 funcionando",
    endpoints: ["/api/players", "/api/teams", "/api/matches"] });
});

// ─────────────────────────────────────────────
// PASO 5: Abrir la puerta (escuchar en un puerto)
// ─────────────────────────────────────────────
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
