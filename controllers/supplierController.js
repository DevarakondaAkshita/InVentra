const Supplier = require("../models/supplier");

const addSupplier = async (req, res) => {
    try {
        const supplier = new Supplier(req.body);
        await supplier.save();
        res.status(201).json({
            success: true,
            message: "Supplier Added Successfully",
            data: supplier
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const getSupplier = async (req, res) => {
    try {
        const suppliers = await Supplier.find();

        res.status(200).json({
            success: true,
            count: suppliers.length,
            data: suppliers
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const getSupplierById = async (req, res) => {
    try {

        const supplier = await Supplier.findById(req.params.id);

        if (!supplier) {
            return res.status(404).json({
                success: false,
                message: "Supplier Not Found"
            });
        }

        res.status(200).json({
            success: true,
            data: supplier
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const updateSupplier = async (req, res) => {
    try {

        const supplier = await Supplier.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!supplier) {
            return res.status(404).json({
                success: false,
                message: "Supplier Not Found"
            }); 
        }

        res.status(200).json({
            success: true,
            message: "Supplier Updated Successfully",
            data: supplier
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const deleteSupplier = async (req, res) => {
    try {

        const supplier = await Supplier.findByIdAndDelete(req.params.id);

        if (!supplier) {
            return res.status(404).json({
                success: false,
                message: "Supplier Not Found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Supplier Deleted Successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    addSupplier,
    getSupplier,
    getSupplierById,
    updateSupplier,
    deleteSupplier
};