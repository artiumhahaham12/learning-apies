const categoriesRepository = require("../repositories/categories.repository");
const { validate } = require("uuid");
//GET all
async function getAllCategories() {
  return await categoriesRepository.getCategories();
}
//ADD category
async function addCategories(category) {
  if (!(category.name || "".length > 0))
    return new Error("name of category most have mor than one letter");
  return await categoriesRepository.addCategories(category);
}

module.exports = {
  getAllCategories,
  addCategories,
};
