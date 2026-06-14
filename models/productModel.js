const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "A product must have a name label"],
    trim: true
  },
  sku: {
    type: String,
    required: [true, "A product must have an explicit SKU identifier code"],
    unique: true,
    trim: true
  },
  category: {
    type: String,
    required: [true, "A product must be classified under a category partition"],
    trim: true
  },
  price: {
    type: Number,
    required: [true, "A product must have a retail price value"]
  },
  stock: {
    type: Number,
    required: [true, "Available stock unit metrics must be declared"],
    default: 0
  },
  description: {
    type: String,
    required: [true, "A product description narrative is required"],
    trim: true
  },
  image: {
    type: String,
    default: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&q=80&w=600"
  }
}, {
  timestamps: true // Automatically injects createdAt and updatedAt fields for your analytics charts
});

const Product = mongoose.model("Product", productSchema);
module.exports = Product;