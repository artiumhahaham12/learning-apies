const productsRepository = require("../repositories/product.repository");
const { validate } = require("uuid");
//GET all
async function getAllProducts() {
  return await productsRepository.getAllProducts();
}
//GET by id
async function getByIdProduct(id) {
  checkId(id);
  return await productsRepository.getProductById(id);
}
//ADD product
async function addProduct(product) {
  checkProduct(product);
  return await productsRepository.addProduct(product);
}
//UPDATE
async function updateProduct(id, product) {
  checkId(id);
  checkProduct(product);
  return await productsRepository.updateProduct(id, product);
}
//DELETE
async function deleteProduct(id) {
  checkId(id);
  return await productsRepository.deleteProduct(id);
}

//check product
function checkProduct(product) {
  if (!(product.name || "".trim().length > 0))
    throw new Error("name of product most have mor than one letter");
  if (!(product.price >= 0 || Number.isNaN(product.price)))
    throw new Error("price should be more or equal to zero or  not number");
  if (!validate(product.categoryId)) throw new Error("category id is invalid");
}
//pagination
async function paginationProduct(page, limit) {
  if (Math.ceil(page) < 0 || Math.ceil(limit) < 0) throw new Error("limit");
  return await productsRepository.paginationProduct(page, limit);
}
//search
async function searchProduct(search) {
  if (!search) throw new Error("search empty");
  return await productsRepository.searchProduct(search);
}
//categtory
async function getByCategoryProduct(category) {
  if (!category) throw new Error("category empty");
  return await productsRepository.getByCategoryProduct(category);
}
//check id
function checkId(id) {
  if (!validate(id)) throw new Error("invalid id");
}
module.exports = {
  getAllProducts,
  getByIdProduct,
  addProduct,
  updateProduct,
  paginationProduct,
  deleteProduct,
  searchProduct,
  getByCategoryProduct,
};
