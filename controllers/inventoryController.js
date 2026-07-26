// controllers/inventoryController.js
const Purchase = require("../models/purchase");
const Sale = require("../models/sale"); // Assuming you have a Sale model

const getCombinedHistory = async (req, res) => {
    try {
        // 1. Fetch data from both collections concurrently
        const [purchases, sales] = await Promise.all([
            Purchase.find().populate("productId").populate("supplierId"),
            Sale.find().populate("productId") // Populate customer or other references if needed
        ]);

        // 2. Format purchases to match the unified structure
        const purchaseHistory = purchases.map(p => ({
            _id: p._id,
            date: p.purchaseDate,
            productName: p.productId?.name || "Unknown Product",
            action: "Purchase",
            quantity: `+${p.quantity}`, // Plus sign for additions
            details: p.supplierId?.supplierName || "Direct Purchase",
            status: "Completed",
            rawDate: new Date(p.purchaseDate)
        }));

        // 3. Format sales to match the unified structure
        const saleHistory = sales.map(s => ({
            _id: s._id,
            date: s.saleDate || s.createdAt,
            productName: s.productId?.name || "Unknown Product",
            action: "Sale",
            quantity: `-${s.quantity}`, // Minus sign for deductions
            details: s.paymentMethod || "Customer Sale", 
            status: s.status || "Completed",
            rawDate: new Date(s.saleDate || s.createdAt)
        }));

        // 4. Merge and sort by date descending (Newest first)
        const combined = [...purchaseHistory, ...saleHistory].sort((a, b) => b.rawDate - a.rawDate);

        res.status(200).json({
            success: true,
            data: combined
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};