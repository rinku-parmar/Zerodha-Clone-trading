const mongoose = require("mongoose");
const { PositionSchema } = require("../schema/PositionsSchema");

const PositionsModel = mongoose.model("Position", PositionSchema);

module.exports = { PositionsModel };