
const { Schema, model } = require("mongoose");
const { v4: uuidv4 } = require("uuid");

const categoriesSchema = new Schema({
  id: {
    type:String,
    default:uuidv4,
    unique:true
  },

  name: {
    type:String,
    required:true
}
,
  description: {
    type:String
  },
  createdAt: {
    type:Date,
    default:Date.now
  },
});

const Categories = model("categories", categoriesSchema);
module.exports = Categories;