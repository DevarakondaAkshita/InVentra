const express = require("express");
const router = express.Router();

const {
    addProduct,
    getProducts,
    getProductById,
    getLowStockProducts,
    updateProduct,
    deleteProduct
} = require("../controllers/productController");

router.post("/", addProduct);
router.get("/", getProducts);
router.get("/lowstock", getLowStockProducts);
router.get("/:id", getProductById);
router.put("/:id", updateProduct);
router.delete("/:id", deleteProduct);

module.exports = router;