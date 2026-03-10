const Joi = require("joi");
const { validate } = require("uuid");

const categoriesSchema = Joi.object({
  id: Joi.string().uuid().optional,
  name: Joi.string().required().min(1),
  description: Joi.string().allow(""),
  createdAt: Joi.date().optional(),
});

//validation function
function valitionCategory(category) {
  return categoriesSchema.validate(category);
}

module.exports = valitionCategory;
