const Match = require("../models/Match");
const { crudController } = require("./crudController");

module.exports = crudController(Match, "Partido");
