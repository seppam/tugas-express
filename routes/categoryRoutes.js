const express = require("express");
const router = express.Router();
const validate = require("../middlewares/validate");
const categoryController = require("../controllers/categoryController");
const {
  createCategorySchema,
  updateCategorySchema,
  idParamSchema
} = require("../validations/categoryValidation");

router.post("/", validate(createCategorySchema), categoryController.createCategory);

router.get("/", categoryController.getCategories);

router.get("/:id", validate(idParamSchema, "params"), categoryController.getCategoryById);

router.put("/:id",
  validate(idParamSchema, "params"),
  validate(updateCategorySchema),
  categoryController.updateCategory
);

router.delete("/:id",
  validate(idParamSchema, "params"),
  categoryController.deleteCategory
);

module.exports = router;