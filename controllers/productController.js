const Product = require("../models/productModel");
const ApiFeatures = require("../utils/ApiFeature");

// Create a new inventory product entry
exports.createProduct = async (req, res) => {
  try {
    const newProduct = await Product.create(req.body);

    res.status(201).json({
      status: "success",
      message: "Successfully added new stationery product entry",
      data: newProduct
    });
  } catch (error) {
    res.status(400).json({
      status: "failed",
      message: error.message
    });
  }
};

// Fetch all listings (Supports search queries, sorting, and pagination via your ApiFeatures utility)
exports.showAllProducts = async (req, res) => {
  try {
    const features = new ApiFeatures(Product.find(), req.query)
      .filter()
      .sort()
      .paginate();
    
    const data = await features.mongooseQuery;
    
    res.status(200).json({
      status: "success",
      results: data.length,
      data: data
    });
  } catch (error) {
    res.status(404).json({
      status: "failed",
      message: "Failed to locate product arrays"
    });
  }
};

// Retrieve a single stationery item by ID
exports.showProduct = async (req, res) => {
  try {
    const data = await Product.findById(req.params.id);

    if (!data) {
      return res.status(404).json({
        status: "failed",
        message: "No product found with that specific ID"
      });
    }

    res.status(200).json({
      status: "success",
      data: data
    });
  } catch (error) {
    res.status(404).json({
      status: "failed",
      message: error.message
    });
  }
};

// Modify an existing entry
exports.updateProduct = async (req, res) => {
  try {
    const data = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true, 
    });

    res.status(200).json({
      status: "success",
      message: "Product entry updated smoothly",
      data: data
    });
  } catch (error) {
    res.status(404).json({
      status: "failed",
      message: error.message
    });
  }
};

// Permanently drop an item from the database
exports.deleteProduct = async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);

    res.status(200).json({
      status: "success",
      message: "Product deleted from index successfully"
    });
  } catch (error) {
    res.status(404).json({
      status: "failed",
      message: error.message
    });
  }
};