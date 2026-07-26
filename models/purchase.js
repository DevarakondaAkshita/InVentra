const mongoose = require("mongoose");

const purchaseSchema = new mongoose.Schema({
    productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required: true
    },
    supplierId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Supplier",
        required : true
    },
    quantity: {
        type: Number,
        required: true
    },
    purchasePrice: {
        type: Number,
        required: true,
        min:0
    },
    purchaseDate: { 
        type: Date,
        default: Date.now
    },
}, {
    timestamps: true
});

module.exports = mongoose.model("Purchase", purchaseSchema);