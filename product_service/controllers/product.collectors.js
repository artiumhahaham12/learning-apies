const productServices = require("../services/products.services");
const validationJoi = require("../validators/product.validators");
const { validate } = require("uuid");
//GET 
async function getAllProducts(req, res) {
  try {
    const { page, limit, search, category } = req.query;

    //pagination
    if (page && limit) {
      let products = await productServices.paginationProduct(page, limit);
      if (!products[0]) return res.status(404).send("product not found");
      return res.status(200).send(products);
    }
    //search
     if (search) {
    
      let products = await productServices.searchProduct(search);
      if (!products[0]) return res.status(404).send("product not found");
      return res.status(200).send(products);
    }
    //get by category
    if (category) {
      let products = await productServices.getByCategoryProduct(category);
      if (!products[0]) return res.status(404).send("product not found");
      return res.status(200).send(products);
      //get all default
    } else {
      const products = await productServices.getAllProducts();
      return res.status(200).send(products);
    }
  } catch (error) {
    return res.status(500).send(error.message);
  }
}
//GET by id
async function getByIdProduct(req, res) {
  try {
    const { id } = req.params;
    if (!validate(id)) return res.status(400).send("not valid uuid");
    const product = await productServices.getByIdProduct(id);
    if (!product) return res.status(404).send("product not found");
    res.status(200).send(product);
  } catch (error) {
    res.status(500).send(error.message);
  }
}
//ADD
async function addProduct(req, res) {
  try {
    let { error } = validationJoi(req.body);
    if (error) {
      return res.status(400).send(error.details[0].message);
    }
    let product = await productServices.addProduct(req.body);
    res.status(201).send(product);
  } catch (error) {
    res.status(500).send(error.message);
  }
}
//update
async function updateProduct(req, res) {
  try {
    if (!validate(req.params.id)) return res.status(400).send("not valid uuid");
    let { error } = validationJoi(req.body);
    if (error) {
      return res.status(400).send(error.details[0].message);
    }

    let product = await productServices.updateProduct(req.params.id, req.body);
    if (!product) return res.status(404).send("product not found");
    res.status(200).send(product);
  } catch (error) {
    res.status(500).send(error.message);
  }
}

//DELETE
async function deleteProduct(req, res) {
  try {
    if (!validate(req.params.id)) return res.status(400).send("not valid uuid");
    let product = await productServices.deleteProduct(req.params.id);
    if (!product) return res.status(404).send("product not found");
    res.status(200).send(product);
  } catch (error) {
    res.status(500).send(error.message);
  }
}
//pagination
/* async function paginationProduct(req,res) {
  try {
    const {page,limit} = req.query;
    let products = await productServices.paginationProduct(page,limit);
    if (!products[0]) return res.status(404).send("product not found");
    res.status(200).send(products)
  } catch (error) {
    es.status(500).send(error.message);
  }
} */
//get product by id
module.exports = {
  getAllProducts,
  getByIdProduct,
  addProduct,
  updateProduct,
  deleteProduct,
};
