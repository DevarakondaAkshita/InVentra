const Sales = require("../models/sale");
const Product = require("../models/product");

const addSales = async (req, res) => {
    try {

        const product = await Product.findById(req.body.productId);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product Not Found"
            });
        }

        if (product.quantity < req.body.quantity) {
            return res.status(400).json({
                success: false,
                message: "Insufficient Product Quantity"
            });
        }

        product.quantity -= req.body.quantity;
        await product.save();

        const { quantity, sellingPrice } = req.body;
        const totalAmount = quantity * sellingPrice;

        const sales = new Sales({
            ...req.body,
            totalAmount
        });

        await sales.save();

        res.status(201).json({
            success: true,
            message: "Sale Recorded Successfully",
            data: sales
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const getSales = async (req, res) => {
    try {

        const sales = await Sales.find()
            .populate("productId")
            .populate("staffId");

        res.status(200).json({
            success: true,
            count: sales.length,
            data: sales
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const getSalesById = async (req, res) => {
    try {

        const sales = await Sales.findById(req.params.id)
            .populate("productId")
            .populate("staffId");

        if (!sales) {
            return res.status(404).json({
                success: false,
                message: "Sale Not Found"
            });
        }

        res.status(200).json({
            success: true,
            data: sales
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const updateSales = async (req, res) => {
    try {

        if (req.body.quantity && req.body.sellingPrice) {
            req.body.totalAmount =
                req.body.quantity * req.body.sellingPrice;
        }

        const sales = await Sales.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!sales) {
            return res.status(404).json({
                success: false,
                message: "Sale Not Found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Sale Updated Successfully",
            data: sales
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const deleteSales = async (req, res) => {
    try {

        const sales = await Sales.findByIdAndDelete(req.params.id);

        if (!sales) {
            return res.status(404).json({
                success: false,
                message: "Sale Not Found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Sale Deleted Successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    addSales,
    getSales,
    getSalesById,
    updateSales,
    deleteSales
};