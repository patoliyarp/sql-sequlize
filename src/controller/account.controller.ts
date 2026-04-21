import { User } from "../models/users.models";
import { Account } from "../models/account.models";
import { Request, Response, NextFunction } from "express";
import { ApiError } from "../utils/ApiError";
import { sequelize } from "../config/db.config";

//create account with transaction
async function createAccount(req: Request, res: Response, next: NextFunction) {
  try {
    const { userId } = req.body;

    if (!userId) {
      return next(new ApiError("User ID is required", 400));
    }

    const result = await sequelize.transaction(async (t) => {
      const user = await User.findByPk(userId, { transaction: t });

      if (!user) {
        throw new ApiError("User not found", 404);
      }

      //check existing account
      const existingAccount = await Account.findOne({
        where: { user_id: userId },
        transaction: t,
      });

      if (existingAccount) {
        return next(new ApiError("User alread has an account", 409));
      }

      const account = await Account.create(
        { user_id: userId, balance: 0 },
        { transaction: t },
      );

      return account;
    });

    res.status(201).json({
      success: true,
      message: "Account created successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
}

//add balance to account with transaction
async function addBalance(req: Request, res: Response, next: NextFunction) {
  try {
    const { accountId, amount } = req.body;

    if (!accountId || !amount) {
      return next(new ApiError("accountId and amount are required", 400));
    }

    if (Number(amount) <= 0) {
      throw new ApiError("amount must be grater than 0", 400);
    }

    const result = await sequelize.transaction(async (t) => {
      const account = await Account.findByPk(accountId, {
        transaction: t,
        lock: t.LOCK.UPDATE,
      });

      if (!account) {
        throw new ApiError("Account not found", 404);
      }

      account.balance = Number(account.balance) + Number(amount);
      await account.save({ transaction: t });
      return account;
    });

    res.status(200).json({
      success: true,
      message: "Balance added successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
}

//get balance by user id

async function getBalanceByUser(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const { userId } = req.params;

    if (!userId) {
      return next(new ApiError("User id is required", 400));
    }
    const user = await User.findByPk(userId, {
      attributes: ["id", "name", "email"],
      include: {
        model: Account,
        as: "account",
        attributes: ["id", "balance"],
      },
    });

    if (!user) {
      return next(new ApiError("User not found", 404));
    }
    res.status(200).json({
      success: true,
      message: "Balance retrieved success",
      data: user,
    });
  } catch (error) {
    next(error);
  }
}


async function transfer(req: Request, res: Response, next: NextFunction) {
  try {
    const { fromAccountId, toAccountId, amount } = req.body;

    if (!fromAccountId || !toAccountId || !amount) {
      return next(new ApiError("all fields are required", 404));
    }

    if (amount <= 0) {
      throw new ApiError("amount must be grater than 0", 400);
    }

    const result = await sequelize.transaction(async (t) => {
      const sender = await Account.findByPk(fromAccountId, {
        transaction: t,
        lock: t.LOCK.UPDATE,
      });

      const receiver = await Account.findByPk(toAccountId, {
        transaction: t,
        lock: t.LOCK.UPDATE,
      });

      if (!sender) {
        throw new Error("Sender account not found");
      }

      if (!receiver) {
        throw new Error("Receiver account not found");
      }
      if (sender.id === receiver.id) {
        throw new Error("Cannot transfer to the same account");
      }

      const senderBalance = Number(sender.balance);
      const transferAmount = Number(amount);

      if (senderBalance < transferAmount) {
        throw new Error("Insufficient balance");
      }

      sender.balance = senderBalance - transferAmount;
      receiver.balance = Number(receiver.balance) + transferAmount;

      await sender.save({ transaction: t });
      await receiver.save({ transaction: t });
    });

    res.status(201).json({
      success: true,
      message: "amount transfer success",

      fromAccountId,
      toAccountId,
      amount,
      data: result,
    });
  } catch (error) {
    next(error);
  }
}

export { transfer, addBalance, createAccount, getBalanceByUser };
