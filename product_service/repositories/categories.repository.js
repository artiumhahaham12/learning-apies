const Categories = require("../models/Categories");

//GET all
async function getCategories() {
  return await Categories.find();
}
//ADD
async function addCategories(category) {
  return await Categories.create(category);
}
//get by name
async function getCategoriesByName(name) {
  return await Categories.findOne({name});
}
module.exports = { getCategories, addCategories,getCategoriesByName };
