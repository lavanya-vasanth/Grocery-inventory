const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: String,
  category: String,
  price: Number,
  quantity: Number,
  expiry: String
});

module.exports = mongoose.model("Product", productSchema);