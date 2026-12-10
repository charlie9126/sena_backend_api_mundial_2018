const Player = require("../models/Player");
const { crudController, handleError } = require("./crudController");

const base = crudController(Player, "Jugador");

// GET /api/players/tallest -> el o los jugadores más altos (cubre empates)
const tallest = async (req, res) => {
  try {
    const top = await Player.findOne().sort({ height: -1 });
    if (!top) return res.json([]);
    const players = await Player.find({ height: top.height });
    res.json(players);
  } catch (error) {
    handleError(res, error);
  }
};

module.exports = { ...base, tallest };
