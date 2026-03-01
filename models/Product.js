const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    name: String,
    description: String,
    price: Number,
    stock: Number,
    categoryId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category",
        required: true
    }
},{
    timestamps: true,
    versionKey: false,
    collection: "products"
});

module.exports = mongoose.model("Product", productSchema);