const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  skills: [String],
  microTasksCompleted: Number,
  validatedSkills: [String],
});

module.exports = mongoose.model('User', userSchema);
