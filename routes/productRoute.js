const express = require("express");
const productController = require("../controllers/productController");

const router = express.Router();

// Routes managing the collection as a whole
router
  .route("/")
  .get(productController.showAllProducts)
  .post(productController.createProduct);

// Routes managing single specific product entries by ID
router
  .route("/:id")
  .get(productController.showProduct)
  .patch(productController.updateProduct)
  .delete(productController.deleteProduct);

module.exports = router;


