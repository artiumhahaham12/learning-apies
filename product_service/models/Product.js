
const { Schema, model } = require("mongoose");
const { v4: uuidv4 } = require("uuid");

const productSchema = new Schema({
  id: {
    type:String,
    default:uuidv4,
    unique:true,
    index:true
  },

  name: {
    type:String,
    required:true
}
,
  description: {
    type:String
  }
,
  price: {
    type:Number,
    required:true
  },

  categoryId: {
    type:String,
    required:true
  },

  status: {
    type: String,
    enum: ["active", "inactive"],
    default:"active"
  },

  createdAt: {
    type:Date,
    default:Date.now
  },
});

const Product = model("products", productSchema);

module.exports = Product;