import { Order } from "../models/order.models";
import { OrderItem } from "../models/orderItem.models";
import { User } from "../models/users.models";
import { fn, col } from "@sequelize/core";
import { Op } from "@sequelize/core";
import { Request, Response, NextFunction } from "express";
import { ApiError } from "../utils/ApiError";
import { sequelize } from "../config/db.config";
import { Products } from "../models/products.models";

async function createOrder(req: Request, res: Response, next: NextFunction) {
  //   const t = await sequelize.transaction();
  try {
    const { userId, items } = req.body;

    if (!userId || !items || !Array.isArray(items) || items.length === 0) {
      return next(new ApiError("User ID and items are required", 400));
    }

    //fetch products and calulate total amount
    const productIds = items.map((item: any) => item.productId);
    let totalAmount = 0;
    const result = await sequelize.transaction(async (t) => {
      // Add your transaction logic here
      const products = await Products.findAll({
        where: {
          id: productIds,
        },
        transaction: t,
      });
      const ProductMap: { [key: number]: any } = {};
      products.forEach((product: any) => {
        ProductMap[product.id] = product;
      });
      //calculate total amount and stock
      for (const item of items) {
        const product = ProductMap[item.productId];
        if (!product) {
          throw new ApiError(
            `Product with ID ${item.productId} not found`,
            404,
          );
        }
        if (product.stock < item.quantity) {
          throw new ApiError(
            `Insufficient stock for product ID ${item.productId}`,
            400,
          );
        }
        totalAmount += product.price * item.quantity;
      }

      // Create the order
      const order = await Order.create(
        { userId, totalAmount },
        { transaction: t },
      );

      // Create order items and update stock
      for (const item of items) {
        const product = ProductMap[item.productId];
        await OrderItem.create(
          {
            orderId: order.id,
            productId: item.productId,
            quantity: item.quantity,
            price: product.price,
          },
          { transaction: t },
        );
        // Update stock
        product.stock -= item.quantity;
        await product.save({ transaction: t });
      }
    });
    return res.status(201).json({
      success: true,
      message: "Order created successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
}

//get order with items
async function getOrder(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    if (!id) {
      return next(new ApiError("Order ID is required", 400));
    }
    const order = await Order.findByPk(id, {
      include: [
        {
          model: OrderItem,
          as: "items",
          include: [
            {
              model: Products,
              attributes: ["name", "price"],
            },
          ],
        },
      ],
    });
    if (!order) {
      return next(new ApiError("Order not found", 404));
    }
    res.status(200).json({
      success: true,
      message: "Order retrieved successfully",
      data: order,
    });
  } catch (error) {
    next(error);
  }
}

//total sales per user
async function getTotalSales(req: Request, res: Response, next: NextFunction) {
  try {
    const sales = await Order.findAll({
      attributes: ["userId", [fn("SUM", col("totalAmount")), "totalSales"]],
      include: [
        {
          model: User,
          attributes: ["id", "name"],
        },
      ],
      group: ["Order.userId", "Users.id", "Users.name"],
    });
    if (!sales || sales.length === 0) {
      return next(new ApiError("No sales data found", 404));
    }
    res.status(200).json({
      success: true,
      message: "Total sales per user retrieved successfully",
      data: sales,
    });
  } catch (error) {
    next(error);
  }
}

//average order value
async function getAverageOrderValue(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const orderValue = await Order.findAll({
      attributes: [[fn("AVG", col("totalAmount")), "averageOrderValue"]],
    });
    if (!orderValue || orderValue.length === 0) {
      return next(new ApiError("No order data found", 404));
    }
    res.status(200).json({
      success: true,
      message: "Average order value retrieved successfully",
      data: orderValue[0].get("averageOrderValue"),
    });
  } catch (error) {
    next(error);
  }
}

//orders in last 7 days

async function recentOrder(req: Request, res: Response, next: NextFunction) {
  try {
    const orders = await Order.findAll({
      where: {
        createdAt: {
          [Op.gte]: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        },
      },
    });
    res.status(200).json({
      success: true,
      message: "Recent orders retrieved successfully",
      data: orders,
    });
  } catch (error) {
    next(error);
  }
}

export {
  createOrder,
  getOrder,
  getTotalSales,
  getAverageOrderValue,
  recentOrder,
};
