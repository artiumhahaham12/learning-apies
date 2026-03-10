const Joi = require("joi");
const { validate } = require("uuid");

const productSchema = Joi.object({
  name: Joi.string().required().min(1),
  description: Joi.string().allow(""),
  price: Joi.number().required().min(0),
  categoryId: Joi.string().required().uuid(),

  status: Joi.string().custom((value, helper) => {
    if (!(value == "active" || value == "inactive"))
      return helper.message("value shold be active or inactive");
    return value;
  }),
  createdAt: Joi.date().optional(),
});

//validation function
function valitionProduct(product) {
  return productSchema.validate(product);
}

module.exports = valitionProduct;
