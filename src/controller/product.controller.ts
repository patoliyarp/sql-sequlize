import { Products } from "../models/products.models";
import { Request, Response, NextFunction } from "express";
import { ApiError } from "../utils/ApiError";
import { Category } from "../models/category.models";

async function addProduct(req: Request, res: Response, next: NextFunction) {
  try {
    const { name, price, categoryId, stock } = req.body;

    //validation for required fields
    if (!name || !price || !categoryId || !stock) {
      return next(new ApiError("All fields are required", 400));
    }

    const product = await Products.create({ name, price, categoryId, stock });

    res.status(201).json({
      success: true,
      message: "Product created successfully",
      data: product,
    });
  } catch (error) {
    next(error);
  }
}

async function getProducts(req: Request, res: Response, next: NextFunction) {
  //pagination
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 10;
  const skip = (page - 1) * limit;
  try {
    // const products = await Products.findAll({ limit, offset: skip });
    const { count, rows: products } = await Products.findAndCountAll({
      limit,
      offset: skip,
      include: [
        {
          model: Category,
          as: "category",
          attributes: ["id", "name"],
        },
      ],
    });

    res.status(200).json({
      success: true,
      message: "Products retrieved successfully",
      data: products,
      pagination: {
        total: count,
        page,
        limit,
      },
    });
  } catch (error) {
    next(error);
  }
}

async function updateProduct(req: Request, res: Response, next: NextFunction) {
  {
    try {
      const { id } = req.params;
      const { name, price, categoryId, stock } = req.body;

      const product = await Products.findByPk(id);
      if (!product) {
        return next(new ApiError("Product not found", 404));
      }

      product.set({
        name: name != "" || name !== undefined ? name : product.name,
        price: price != "" || price !== undefined ? price : product.price,
        categoryId:
          categoryId != "" || categoryId !== undefined
            ? categoryId
            : product.category_id,
        stock: stock != "" || stock !== undefined ? stock : product.stock,
      });
    } catch (error) {
      next(error);
    }
  }
}

const deleteProduct = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;

    if (!id) {
      return next(new ApiError("Product ID is required", 400));
    }
    const product = await Products.findByPk(id);
    if (!product) {
      return next(new ApiError("Product not found", 404));
    }
    await product.destroy();
    res.status(200).json({
      success: true,
      message: "Product deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

export { addProduct, getProducts, updateProduct, deleteProduct };
