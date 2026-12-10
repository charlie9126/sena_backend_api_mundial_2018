// Modelo de partidos -> colección "matches"
const mongoose = require("mongoose");

const matchSchema = new mongoose.Schema(
  {
    team1: { type: String, required: true, trim: true },
    team2: { type: String, required: true, trim: true },
    date: { type: Date, required: true }, // fecha y hora del partido
  },
  { versionKey: false }
);

module.exports = mongoose.model("Match", matchSchema);
