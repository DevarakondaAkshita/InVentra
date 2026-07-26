const Product = require("../models/product");
const Supplier = require("../models/supplier");
const Purchase = require("../models/purchase");
const Sales = require("../models/sale");

const getDashboard = async (req, res) => {
    try {
        // 1. Fetch metric counts concurrently
        const [totalProducts, totalSuppliers, totalPurchases, totalSales, lowStockProducts] = 
            await Promise.all([
                Product.countDocuments(),
                Supplier.countDocuments(),
                Purchase.countDocuments(),
                Sales.countDocuments(),
                Product.countDocuments({ quantity: { $lt: 10 } })
            ]);

        // 2. Dynamically calculate Live Revenue from Sales
        // Adjust the field string '_id: null, total: { $sum: "$totalAmount" }' depending on your Sales schema field names
        const revenueAggregate = await Sales.aggregate([
            { $group: { _id: null, total: { $sum: "$totalAmount" } } }
        ]);
        const revenue = revenueAggregate.length > 0 ? revenueAggregate[0].total : 0;

        // 3. Fetch recent data feeds to create a Live Inventory Feed
        const [recentPurchases, recentSales] = await Promise.all([
            Purchase.find().sort({ createdAt: -1 }).limit(5).populate("productId"),
            Sales.find().sort({ createdAt: -1 }).limit(5).populate("productId")
        ]);

        // 4. Map and merge into a single uniform transaction matrix
        const formattedPurchases = recentPurchases.map(p => ({
            product: p.productId?.name || "Unknown Product",
            action: "Purchased",
            quantity: `+${p.quantity}`,
            date: p.purchaseDate ? new Date(p.purchaseDate).toLocaleDateString() : new Date(p.createdAt).toLocaleDateString(),
            rawDate: p.purchaseDate ? new Date(p.purchaseDate) : new Date(p.createdAt)
        }));

        const formattedSales = recentSales.map(s => ({
            product: s.productId?.name || "Unknown Product",
            action: "Sold",
            quantity: `-${s.quantity}`,
            date: s.saleDate ? new Date(s.saleDate).toLocaleDateString() : new Date(s.createdAt).toLocaleDateString(),
            rawDate: s.saleDate ? new Date(s.saleDate) : new Date(s.createdAt)
        }));

        // Sort by most recent chronological timestamp
        const recentActivity = [...formattedPurchases, ...formattedSales]
            .sort((a, b) => b.rawDate - a.rawDate)
            .slice(0, 5); 

        // 5. Package and return standard json payload response
        res.status(200).json({
            success: true,
            data: {
                totalProducts,
                totalSuppliers,
                totalPurchases,
                totalSales,
                lowStockProducts,
                revenue,
                recentActivity
            }
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = { getDashboard };