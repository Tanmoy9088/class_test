const express = require("express");
const ProductController = require("../controller/product.controller");
const router = express.Router();

router.get("/v1/products", ProductController.getProduct);
router.post("/v1/create/products", ProductController.createProduct);
router.get("/v1/products/:id", ProductController.getProductById);
router.put("/v1/products/:id", ProductController.softDelete);
router.get("/v1/search/products/:query", ProductController.SearchAndFilter);
// router.get("/v1/filter/products/:query", ProductController.Filter);

module.exports = router;
