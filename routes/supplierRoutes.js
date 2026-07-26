const express=require("express");
const router=express.Router();

const {
    addSupplier,
    getSupplier,
    getSupplierById,
    updateSupplier,
    deleteSupplier
} = require("../controllers/supplierController");

router.post("/", addSupplier);
router.get("/", getSupplier);
router.get("/:id", getSupplierById);
router.put("/:id", updateSupplier);
router.delete("/:id", deleteSupplier);
module.exports=router;
