const Product = require("../models/Product");
const categoriesRepository = require("./categories.repository")

// GET all
async function getAllProducts() {
  return Product.find();
}

// GET by id
async function getProductById(id) {
  return Product.findOne({ id });
}

// ADD
async function addProduct(product) {
  return Product.create(product);
}

// UPDATE
async function updateProduct(id, product) {
  return Product.findOneAndUpdate(
    { id },
    product,
    { new: true}
  );
}

// DELETE
async function deleteProduct(id) {
  return Product.findOneAndDelete({ id });
}
// pagination
async function paginationProduct(page,limit) {
  return await Product.find({}).skip((page-1)*limit).limit(limit)
}
//search
async function searchProduct(search) {

  return await Product.find({
  $or: [
    { name: { $regex: search, $options: "i" } },
    { description: { $regex: search, $options: "i" } }
  ]
})
}
//category
async function getByCategoryProduct(categoryName) {
  const {id} = await categoriesRepository.getCategoriesByName(categoryName);
  return await Product.find({categoryId:id})
}

module.exports = {
  getAllProducts,
  getProductById,
  addProduct,
  updateProduct,
  deleteProduct,paginationProduct,searchProduct,getByCategoryProduct
};