const Product = require("../model/userproModel");

// add products

exports.addProduct = async (req, res) => {
  console.log("inside addProducts");
  const { proId, proName, proCategory, proPrice, proStock } = req.body;

  try {
    const existingProduct = await Product.findOne({ proId });
    if (existingProduct) {
      res.status(409).json("product already added");
    } else {
      const newProduct = new Product({
        proId,
        proName,
        proCategory,
        proPrice,
        proStock,
      });
      await newProduct.save();
      res.status(200).json(newProduct);
    }
  } catch (err) {
    res.status(500).json(err);
  }
};

// view products
exports.viewProduct = async (req, res) => {
  console.log("inside getAllProducts");
  try {
    const allProducts = await Product.find();
    res.status(200).json(allProducts);
  } catch (err) {
    res.status(500).json(err);
  }
};

// update
exports.updateProduct = async (req, res) => {
  try {
    const updatedProduct = await Product.findOneAndUpdate(
      { proId: req.params.proId },
      req.body,
      { new: true }
    );

    if (!updatedProduct) {
      return res.status(404).json("Product not available");
    }

    res.status(200).json(updatedProduct);
  } catch (err) {
    res.status(500).json(err);
  }
};

// delete
exports.deleteProduct = async (req, res) => {
  console.log("inside deleteProduct");

  const { proId } = req.params;

  try {
    const deletedProduct = await Product.findOneAndDelete({ proId });

    if (!deletedProduct) {
      return res.status(404).json("Product not available");
    }

    res.status(200).json("Product deleted");
  } catch (err) {
    res.status(500).json(err);
  }
};
