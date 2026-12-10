const Team = require("../models/Team");
const { crudController } = require("./crudController");

module.exports = crudController(Team, "Equipo");
