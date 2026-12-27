
import Product from "../models/Product.js";

// @desc    Create a new product
// @route   POST /api/products
export const createProduct = async (req, res) => {
  try {
    const { name, price, description, category } = req.body;

    // Required field validation
    if (
      typeof name !== "string" ||
      !name.trim() ||
      price === undefined ||
      price === null ||
      typeof description !== "string" ||
      !description.trim() ||
      typeof category !== "string" ||
      !category.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const product = await Product.create({
      name,
      price,
      description,
      category,
    });

    return res.status(201).json({
      success: true,
      message: "Product created successfully",
      data: product,
    });
  } catch (error) {
    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// @desc    Get all products with filters and pagination
// @route   GET /api/products
export const getProducts = async (req, res) => {
  try {
    const {
      category,
      minPrice,
      maxPrice,
      page = "1",
      limit = "10",
    } = req.query;

    // Category validation
    if (category !== undefined && (typeof category !== "string" || !category.trim())) {
      return res.status(400).json({
        success: false,
        message: "Invalid category",
      });
    }

    // Price filter validation
    const minimum = minPrice !== undefined ? Number(minPrice) : undefined;
    const maximum = maxPrice !== undefined ? Number(maxPrice) : undefined;

    if (
      (minPrice !== undefined &&
        (minPrice.trim() === "" || !Number.isFinite(minimum) || minimum < 0)) ||
      (maxPrice !== undefined &&
        (maxPrice.trim() === "" || !Number.isFinite(maximum) || maximum < 0))
    ) {
      return res.status(400).json({
        success: false,
        message: "Price filters must be valid non-negative numbers",
      });
    }

    if (
      minimum !== undefined &&
      maximum !== undefined &&
      minimum > maximum
    ) {
      return res.status(400).json({
        success: false,
        message: "minPrice cannot be greater than maxPrice",
      });
    }

    // Pagination validation
    const currentPage = Number(page);
    const pageLimit = Number(limit);

    if (
      String(page).trim() === "" ||
      !Number.isInteger(currentPage) ||
      currentPage < 1
    ) {
      return res.status(400).json({
        success: false,
        message: "Page must be a positive integer",
      });
    }

    if (
      String(limit).trim() === "" ||
      !Number.isInteger(pageLimit) ||
      pageLimit < 1 ||
      pageLimit > 100
    ) {
      return res.status(400).json({
        success: false,
        message: "Limit must be an integer between 1 and 100",
      });
    }

    // Build database filter
    const filter = {};

    if (category) {
      filter.category = {
        $regex: category.trim(),
        $options: "i",
      };
    }

    if (minimum !== undefined || maximum !== undefined) {
      filter.price = {};

      if (minimum !== undefined) {
        filter.price.$gte = minimum;
      }

      if (maximum !== undefined) {
        filter.price.$lte = maximum;
      }
    }

    const skip = (currentPage - 1) * pageLimit;

    const [products, totalProducts] = await Promise.all([
      Product.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(pageLimit),

      Product.countDocuments(filter),
    ]);

    return res.status(200).json({
      success: true,
      totalProducts,
      currentPage,
      totalPages: Math.ceil(totalProducts / pageLimit),
      data: products,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// @desc    Get a single product
// @route   GET /api/products/:id
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: product,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: "Invalid product ID",
    });
  }
};

// @desc    Update a product
// @route   PUT /api/products/:id
export const updateProduct = async (req, res) => {
  try {
    const { name, price, description, category } = req.body;

    // Validate supplied fields
    if (
      (name !== undefined &&
        (typeof name !== "string" || !name.trim())) ||
      (description !== undefined &&
        (typeof description !== "string" || !description.trim())) ||
      (category !== undefined &&
        (typeof category !== "string" || !category.trim())) ||
      (price !== undefined &&
        (price === null || price === "" || !Number.isFinite(Number(price))))
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide valid product fields",
      });
    }

    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    if (name !== undefined) product.name = name;
    if (price !== undefined) product.price = price;
    if (description !== undefined) product.description = description;
    if (category !== undefined) product.category = category;

    const updatedProduct = await product.save();

    return res.status(200).json({
      success: true,
      message: "Product updated successfully",
      data: updatedProduct,
    });
  } catch (error) {
    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// @desc    Delete a product
// @route   DELETE /api/products/:id
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Product deleted successfully",
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: "Invalid product ID",
    });
  }
};
