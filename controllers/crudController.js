// Controlador genérico: crea las 5 operaciones CRUD para cualquier modelo.
// Se reutiliza para jugadores, equipos y partidos (evita repetir código).

const handleError = (res, error) => {
  if (error.name === "ValidationError" || error.name === "CastError") {
    return res.status(400).json({ mensaje: "Datos inválidos", detalle: error.message });
  }
  if (error.code === 11000) {
    return res.status(409).json({ mensaje: "El registro ya existe", detalle: error.message });
  }
  return res.status(500).json({ mensaje: "Ocurrió un error", detalle: error.message });
};

const crudController = (Model, nombre) => ({
  // GET /  -> listar (acepta filtros por query, ej: ?team=Japan)
  index: async (req, res) => {
    try {
      const filtro = { ...req.query };
      // Filtro especial: ?maxHeight=170 -> estatura menor a 170
      if (filtro.maxHeight) {
        filtro.height = { $lt: Number(filtro.maxHeight) };
        delete filtro.maxHeight;
      }
      const docs = await Model.find(filtro);
      res.json(docs);
    } catch (error) {
      handleError(res, error);
    }
  },

  // GET /:id -> buscar uno por id
  show: async (req, res) => {
    try {
      const doc = await Model.findById(req.params.id);
      if (!doc) return res.status(404).json({ mensaje: `${nombre} no encontrado` });
      res.json(doc);
    } catch (error) {
      handleError(res, error);
    }
  },

  // POST / -> registrar uno nuevo (datos en el body en formato JSON)
  store: async (req, res) => {
    try {
      const doc = new Model(req.body);
      await doc.save();
      res.status(201).json({ mensaje: `${nombre} registrado`, data: doc });
    } catch (error) {
      handleError(res, error);
    }
  },

  // PUT /:id -> actualizar (solo los campos enviados en el body)
  update: async (req, res) => {
    try {
      const doc = await Model.findByIdAndUpdate(
        req.params.id,
        { $set: req.body },
        { returnDocument: "after", runValidators: true }
      );
      if (!doc) return res.status(404).json({ mensaje: `${nombre} no encontrado` });
      res.json({ mensaje: `${nombre} actualizado`, data: doc });
    } catch (error) {
      handleError(res, error);
    }
  },

  // DELETE /:id -> eliminar
  destroy: async (req, res) => {
    try {
      const doc = await Model.findByIdAndDelete(req.params.id);
      if (!doc) return res.status(404).json({ mensaje: `${nombre} no encontrado` });
      res.json({ mensaje: `${nombre} eliminado`, data: doc });
    } catch (error) {
      handleError(res, error);
    }
  },
});

module.exports = { crudController, handleError };
