const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  reg: {
    type: String,
    required: true,
    unique: true
  },
  course: {
    type: String,
    required: true
  }
});

module.exports = mongoose.model("Student", studentSchema);
