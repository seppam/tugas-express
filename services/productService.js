const { Product, Category } = require("../models");

exports.createProduct = async (data) => {
  const category = await Category.findById(data.categoryId);
  if (!category) throw new Error("Category tidak ditemukan");

  return await Product.create(data);
};

exports.getProducts = async () => {
  return await Product.find().populate("categoryId");
};

exports.getProductById = async (id) => {
  return await Product.findById(id).populate("categoryId");
};

exports.updateProduct = async (id, data) => {
  return await Product.findByIdAndUpdate(id, data, { new: true });
};

exports.deleteProduct = async (id) => {
  return await Product.findByIdAndDelete(id);
};