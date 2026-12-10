// Modelo de jugadores -> colección "players"
const mongoose = require("mongoose");

const playerSchema = new mongoose.Schema(
  {
    team: { type: String, required: true, trim: true },
    playerNumber: { type: Number, required: true, min: 1, max: 99 },
    position: { type: String, required: true, enum: ["GK", "CB", "CM", "CF"] },
    playerName: { type: String, required: true, trim: true },
    birthDate: { type: Date, required: true },
    shirtName: { type: String, required: true, trim: true },
    club: { type: String, required: true, trim: true },
    height: { type: Number, required: true, min: 140, max: 230 },
    weight: { type: Number, required: true, min: 40, max: 150 },
  },
  { versionKey: false }
);

module.exports = mongoose.model("Player", playerSchema);
