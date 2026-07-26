const Purchase = require("../models/purchase");
const Product = require("../models/product");

const addPurchase = async (req, res) => {
    try {
        const { productId, supplierId, quantity, purchasePrice, purchaseDate } = req.body;

        const product = await Product.findById(productId);
        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product Not Found"
            });
        }

        // Convert the values to strict numbers
        const numericQuantity = Number(quantity);
        const numericPrice = Number(purchasePrice);

        // Build the purchase document safely
        const purchase = new Purchase({
            productId,
            supplierId,
            quantity: numericQuantity,
            purchasePrice: numericPrice,
            purchaseDate
        });
        await purchase.save();

        // Safely add numbers together
        product.quantity += numericQuantity;
        await product.save();

        res.status(201).json({
            success: true,
            message: "Purchase Added Successfully",
            data: purchase
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
const getPurchases = async (req, res) => {
    try {

        const purchases = await Purchase.find()
            .populate("productId")
            .populate("supplierId");

        res.status(200).json({
            success: true,
            count: purchases.length,
            data: purchases
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

const getPurchaseById = async (req, res) => {
    try {

        const purchase = await Purchase.findById(req.params.id)
            .populate("productId")
            .populate("supplierId");

        if (!purchase) {
            return res.status(404).json({
                success: false,
                message: "Purchase Not Found"
            });
        }

        res.status(200).json({
            success: true,
            data: purchase
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

const updatePurchase = async (req, res) => {
    try {

        const purchase = await Purchase.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!purchase) {
            return res.status(404).json({
                success: false,
                message: "Purchase Not Found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Purchase Updated Successfully",
            data: purchase
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

const deletePurchase = async (req, res) => {
    try {

        const purchase = await Purchase.findByIdAndDelete(req.params.id);

        if (!purchase) {
            return res.status(404).json({
                success: false,
                message: "Purchase Not Found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Purchase Deleted Successfully"
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

module.exports = {
    addPurchase,
    getPurchases,
    getPurchaseById,
    updatePurchase,
    deletePurchase
};