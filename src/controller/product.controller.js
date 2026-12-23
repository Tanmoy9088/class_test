const Product = require("../models/product.model");

class productController {
  async getProduct(req, res) {
    try {
      const data = await Product.find({ isDeleted: false });
      return res.status(200).json({
        status: true,
        total: data.length,
        data: data,
      });
    } catch (error) {
      return res.status(500).json({
        status: true,
        message: error.message,
      });
    }
  }
  async getProductById(req, res) {
    try {
      const { id } = req.params;
      const singleProduct = await Product.findById(id);
      return res.status(200).json({
        status: true,
        data: singleProduct,
        message: `${id.toString().slice(-5)} is shown successfully`,
      });
    } catch (error) {
      return res.status(500).json({
        status: true,
        message: error.message,
      });
    }
  }
  async createProduct(req, res) {
    try {
      const {
        name,
        decription,
        price,
        variants: [{ size, color, stock }],
      } = req.body;
      if ((!name, !decription, !price)) {
        return res.status(404).json({
          status: false,
          message: "All fields are required",
        });
      } else {
        const productData = new Product({
          name,
          decription,
          price,
          variants: [{ size, color, stock }],
          isDeleted: false,
        });
        const data = await productData.save();
        return res.status(201).json({
          status: true,
          message: "new Product created successfully",
          data: data,
        });
      }
    } catch (error) {
      return res.status(500).json({
        status: true,
        message: error.message,
      });
    }
  }
  async softDelete(req, res) {
    try {
      const { id } = req.params;
      const product = await Product.findByIdAndUpdate(
        id,
        { isDeleted: true },
        { new: true },
      );

      return res.status(200).json({
        message: `${id.toString().slice(-5)} is deleted successfully`,
        data: product,
      });
    } catch (error) {
      return res.status(500).json({
        status: true,
        message: error.message,
      });
    }
  }
  async SearchAndFilter(req, res) {
    try {
      const { query } = req.params;

      if (!query?.trim()) {
        return res.status(400).json({
          status: false,
          message: "Search query is required",
        });
      }

      const product = await Product.find({
        $or: [
          { name: { $regex: query, $options: "i" } },
          { category: { $regex: query, $options: "i" } },
          { brand: { $regex: query, $options: "i" } },
        ],
      });

      if (product.length === 0) {
        return res.status(404).json({
          status: false,
          message: "Product not found",
        });
      }

      return res.status(200).json({
        status: true,
        message: "Product fetched successfully",
        total: product.length,
        data: product,
      });
    } catch (error) {
      return res.status(500).json({
        status: false,
        message: error.message,
      });
    }
  }
//   async Filter(req, res) {
//     try {
//       const { category, brand, price } = req.query;

//       const filter = {};

//       if (category) {
//         filter.category = {
//           $regex: category,
//           $options: "i",
//         };
//       }

//       if (brand) {
//         filter.brand = {
//           $regex: brand,
//           $options: "i",
//         };
//       }

//       if (price) {
//         filter.price = Number(price);
//       }

//       const products = await Product.find(filter);

//       return res.status(200).json({
//         status: true,
//         total: products.length,
//         data: products,
//       });
//     } catch (error) {
//       return res.status(500).json({
//         status: false,
//         message: error.message,
//       });
//     }
//   }
}

module.exports = new productController();
