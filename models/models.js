const mongoose = require("mongoose");
//schema
const userSchema = new mongoose.Schema(
  {
    first_name: {
      type: String,
      required: true,
    },
    last_name: {
      type: String,
    },
    email: {
      type: String,
      required: true,
      unqiue: true,
    },
    gender: {
      type: String,
    },
  },
  { timestamps: true }
);
//models
const User = mongoose.model("Users", userSchema);

module.exports = User;
