const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    adjective: { type: String, required: true },
    description: { type: String, required: true },    // FIXED spelling
    price: { type: Number, required: true },          // FIXED type
    category: { type: String, required: true },       // keep simple category string
    imageUrl: { type: String, required: true },       // Added imageUrl
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", ProductSchema);
