import Transaction from "../models/transaction.model.js";

// Add a new transaction
export const createTransaction = async (userId, data) => {
  const transaction = await Transaction.create({
    user: userId,
    title: data.title,
    amount: data.amount,
    type: data.type,
    category: data.category,
    paymentMethod: data.paymentMethod,
    transactionDate: data.transactionDate,
  });

  return transaction;
};

// Get all transactions of user
export const getAllTransactions = async (userId) => {
  const transactions = await Transaction.find({
    user: userId,
  }).sort({ transactionDate: -1 });

  return transactions;
};

// Delete a transaction
export const deleteTransaction = async (userId, transactionId) => {
  const transaction = await Transaction.findOneAndDelete({
    _id: transactionId,
    user: userId,
  });

  if (!transaction) {
    throw new Error("Transaction not found");
  }

  return transaction;
};

// Update a transaction
export const updateTransaction = async (userId, transactionId, data) => {
  const transaction = await Transaction.findOneAndUpdate(
    {
      _id: transactionId,
      user: userId,
    },
    data,
    {
      new: true,
      runValidators: true,
    },
  );
  if (!transaction) {
    throw new Error("Transaction not found");
  }
  return transaction;
};
