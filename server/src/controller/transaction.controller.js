import {
  createTransaction,
  getAllTransactions,
  deleteTransaction,
  updateTransaction,
} from "../services/transaction.service.js";

export const addTransaction = async (req, res, next) => {
  try {
    const transaction = await createTransaction(req.user.id, req.body);

    res.status(201).json({
      success: true,
      message: "Transaction added sucessfully",
      data: transaction,
    });
  } catch (error) {
    next(error);
  }
};

export const getTransactions = async (req, res, next) => {
  try {
    const transactions = await getAllTransactions(req.user.id);

    res.status(200).json({
      success: true,
      data: transactions,
    });
  } catch (error) {
    next(error);
  }
};

export const removeTransaction = async(req, res, next) => {
    try{
        await deleteTransaction(
            req.user.id,
            req.params.id
        );

        res.status(200).json({
            success: true,
            message: "Transaction deleted sucessfully"
        });
    } catch(error){
        next(error);
    }
};

export const editTransaction = async(req, res, next) =>{
    try{
        const transaction = await updateTransaction(
            req.user.id,
            req.params.id,
            req.body
        );

        res.status(200).json({
            success: true,
            data: transaction
        });
    } catch(error){
        next(error);
    }
};