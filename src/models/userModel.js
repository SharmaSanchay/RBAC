const mongoose = require("mongoose");
const { USER_ROLES } = require("../constants");

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      required: true,
      enum: [USER_ROLES.ADMIN, USER_ROLES.MANAGER, USER_ROLES.USER],
    },
  },
  { timestamps: true }
);
module.exports = mongoose.model("User", userSchema);
