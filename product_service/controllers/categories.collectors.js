const categoriesServices = require("../services/categories.services");
const validationJoi = require("../validators/categories.validators");


//GET all
async function getAllCategories(req, res) {
  try {
    const categories = await categoriesServices.getAllCategories();
    res.status(200).send(categories);
  } catch (error) {
    res.status(500).send(error.message);
  }
}
//ADD
async function addCategories(req, res) {
  try {
    const { error } = validationJoi(req.body);
    if (error) return res.status(401).send(error.details[0].message);
    const category = await categoriesServices.addCategories(req.body);
    res.status(201).send(category);
  } catch (error) {
    res.status(500).send(error.message);
  }
}
module.exports = {
  getAllCategories,
  addCategories,
};
