const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    category: {
        type: String,
        required: true
    },

    price: {
        type: Number,
        required: true,
        min: 0
    },

    quantity: {
        type: Number,
        required: true,
        default: 0
    },

    status: {
        type: String,
        enum: ["Available", "Out of Stock"],
        default: "Available"
    },

    supplierId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Supplier"
    },

    description: {
        type: String,
        default: ""
    }
}, {
    timestamps: true
});

module.exports = mongoose.model("Product", productSchema);