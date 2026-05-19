const mongoose = require("mongoose");

const complaintSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: false,
    },

    email: {
      type: String,
      required: false,
    },

    title: {
      type: String,
      required: false,
    },

    category: {
      type: String,
      required: false,
    },

    location: {
      type: String,
      required: false,
    },

    description: {
      type: String,
      required: false,
    },

    status: {
      type: String,
      default: "Pending",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Complaint",
  complaintSchema
);