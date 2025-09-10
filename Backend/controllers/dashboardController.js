const Income = require("../model/Income");
const Expense = require("../model/Expense");

const {isValidObjectId, Types} = require('mongoose');


// Dashboard Data
exports.getDashboardData = async (req, res) =>{

    const now = Date.now();

    try {
        const userId = req.user.id;
        const userObjectId = new Types.ObjectId(String(userId));

        // fetch total income and expense
        const totalIncome = await Income.aggregate([
            {$match:{userId:userObjectId}},
            {$group:{_id:null, total:{$sum:"$amount"}}},
        ]);

        console.log("totalIncome", {totalIncome, userId:isValidObjectId(userId)});

        const totalExpense = await Expense.aggregate([
            {$match:{userId:userObjectId}},
            {$group:{_id:null, total:{$sum:"$amount"}}},
        ]);
        console.log("totalExpense", {totalExpense, userId:isValidObjectId(userId)});

        // Get income tranaction in the last 60 days

        const last60DaysIncomeTransactions = await Income.find({
            userId,
            date:{$gte: new Date(now - 60 * 24 * 60 * 60*1000)},

        }).sort({date:-1});

        // get total income for last 60 days

        const incomeLast60Days = last60DaysIncomeTransactions.reduce((sum, transaction)=>sum+ transaction.amount,0 );

        //get expense transaction in the last 30 days

        const last30DaysExpenseTransactions = await Expense.find({
            userId,
            date:{$gte: new Date(now- 30 * 24 * 60 * 60 * 1000)},
           
        }).sort({date:-1});

         console.log("Filtering expense for date >=", new Date(now - 30 * 24 * 60 * 60 * 1000))
        const expenseLast30Days = last30DaysExpenseTransactions.reduce((sum, transaction) => sum + transaction.amount, 0);


        // fetch last 5 transaction (income + exprense)

        const lastTransactions = [
            ...(await Income.find({userId}).sort({date:-1}).limit(5)).map((txn) =>({
                ...txn.toObject(),
                type:"income",
            })),
            ...(await Expense.find({userId}).sort({date:-1}).limit(5)).map((txn)=>({
                ...txn.toObject(),
                type:"expense",
            })
        ),
        ].sort((a,b) => b.date - a.date); // sort latest first
        
        // final response 
        res.json({
            totalBalance : (totalIncome[0]?.total || 0) -(totalExpense[0]?.total || 0),
            totalIncome : totalIncome[0]?.total || 0,
            totalExpense : totalExpense[0]?.total || 0,

            last30DaysExpense :{
                total: expenseLast30Days,
                transaction: last30DaysExpenseTransactions,
            },
            last60DaysIncome :{
                total : incomeLast60Days,
                transaction: last60DaysIncomeTransactions,

            },
            recentTransactions : lastTransactions,

        });

    } catch (error) {
        res.status(500).json({message:"Server error"});
    }
}