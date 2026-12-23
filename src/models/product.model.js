const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const ProductSchema = new Schema(
  {
    name: String,
    description: String,
    shortDescription: String,
    brand: String,
    category: String,
    price: Number,
    discountPrice: Number,
    currency: String,
    variants: [
      {
        size: String,
        color: String,
        stock: Number,
        price: Number,
      },
    ],
    tags: [String],
    status: String,
    isDeleted: Boolean,
  },
  { timestamps: true },
);

const ProductModel = mongoose.model("product", ProductSchema);

module.exports = ProductModel;
