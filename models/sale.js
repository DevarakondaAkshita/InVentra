const mongoose = require("mongoose");

const salesSchema = new mongoose.Schema({
    productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product"
    },
    quantity: {
        type: Number,
        required: true
    },
    sellingPrice:{
        type: Number,
        required: true
    },
    totalAmount: {
        type: Number,
        required: true,
        min: 0
    },
    paymentMethod: {
        type: String,
        enum: ["Cash", "Card", "UPI"],
        required: true
    },
    staffId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    },
    saleDate: {
        type: Date,
        default: Date.now
    },
}, {
    timestamps: true
});

module.exports = mongoose.model("Sale", salesSchema);