const mongoose = require("mongoose");

const memberSchema = new mongoose.Schema({
  name: {
    type: String,
  },
  gender: {
    type: String,
  },
  dob: {
    type: String,
  },
});

module.exports = mongoose.model("member", memberSchema);
