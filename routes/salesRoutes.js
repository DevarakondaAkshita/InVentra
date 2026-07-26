const express=require("express");
const router=express.Router();

const {
    addSales,
    getSales,
    getSalesById,
    updateSales,
    deleteSales
} = require("../controllers/salesController");

router.post("/", addSales);
router.get("/", getSales);
router.get("/:id", getSalesById);
router.put("/:id", updateSales);
router.delete("/:id", deleteSales);
module.exports=router;
