const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  subject: { type: String, required: true },
  message: { type: String },
});

// Use connection-specific model registration to avoid overwrite error
const getUserModel = (conn) => {
  return conn.models.User || conn.model("User", userSchema);
};

module.exports = getUserModel;
