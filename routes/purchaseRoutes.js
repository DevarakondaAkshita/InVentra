const express=require("express");
const router=express.Router();

const {
    addPurchase,
    getPurchases,
    getPurchaseById,
    updatePurchase,
    deletePurchase
} = require("../controllers/purchaseController");

router.post("/", addPurchase);
router.get("/", getPurchases);
router.get("/:id", getPurchaseById);
router.put("/:id", updatePurchase);
router.delete("/:id", deletePurchase);
module.exports=router;
