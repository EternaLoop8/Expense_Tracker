import User from "../models/user.model.js";
import Transaction from "../models/transaction.model.js";

export const getDashboardData = async (userId) => {
  // 1. Get the user's name and profile picture
  const user = await User.findById(userId).select("name avatar");
  if (!user) {
    throw new Error("User not found");
  }

  // 2. Get all transactions for this user, newest first
  const allTransactions = await Transaction.find({ user: userId }).sort({
    transactionDate: -1,
  });

  // 3. Date range for the current month
  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const startOfNextMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1);

  // 4. Loop once to calculate monthly spending and bank balance
  let moneySpentThisMonth = 0;
  let totalIncome = 0;
  let totalExpense = 0;

  for (const tx of allTransactions) {
    if (tx.type === "income") {
      totalIncome += tx.amount;
    } else if (tx.type === "expense") {
      totalExpense += tx.amount;

      if (
        tx.transactionDate >= startOfMonth &&
        tx.transactionDate < startOfNextMonth
      ) {
        moneySpentThisMonth += tx.amount;
      }
    }
  }

  // 5. Return only the 5 dashboard fields
  return {
    name: user.name,
    dp: user.avatar || "",
    moneySpentThisMonth,
    bankBalance: totalIncome - totalExpense,
    recentTransaction: allTransactions[0] || null,
  };
};
