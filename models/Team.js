// Modelo de equipos -> colección "teams"
const mongoose = require("mongoose");

const teamSchema = new mongoose.Schema(
  {
    _id: { type: Number }, // en los datos de prueba: 5 (Colombia) y 15 (Japón)
    abbreviation: { type: String, required: true, lowercase: true, trim: true, minlength: 3, maxlength: 3 },
    country: { type: String, required: true, trim: true },
    confederation: {
      type: String,
      required: true,
      enum: ["AFC", "CAF", "CONCACAF", "CONMEBOL", "OFC", "UEFA"],
    },
  },
  { versionKey: false }
);

module.exports = mongoose.model("Team", teamSchema);
