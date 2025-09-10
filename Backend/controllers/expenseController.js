
const User = require("../model/User");
const xlsx = require('xlsx');
const Expense = require("../model/Expense");


// Add expense source
exports.addExpense = async (req, res) => {

    const userId = req.user.id;
    try {
        const { icon, category, amount, date } = req.body;

        if (!category || !amount || !date) {
           return res.status(400).json({ message: "All fields are required" });
        }

        const newExpense = new Expense({
            userId,
            icon,
            category,
            amount,
            date: new Date(date),
        });

        await newExpense.save();
        res.status(200).json(newExpense);


    } catch (error) {
        res.status(500).json({ message: "Server error" ,error});
    }

}

// Get expense income 
exports.getExpense = async (req, res) => {
    const userId = req.user.id;

    try {
        const expense = await Expense.find({ userId }).sort({ date: -1 });

        res.json({ expense });
    }
    catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
}

// delete expense 
exports.deleteExpense = async (req, res) => {
    try {
        await Expense.findByIdAndDelete(req.params.id);
        res.json({ message: "Expense deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "server Error" });
    }
}

// download excel report


exports.downloadExpenseExcel = async (req, res) => {
  const userId = req.user.id;

  try {
    const expense = await Expense.find({ userId }).sort({ date: -1 });
    
    // Prepare the data for the Excel file
    const data = expense.map((item) => ({
      category: item.category,
      Amount: item.amount,
      Date: item.date.toISOString().split('T')[0], // Format the date
    }));

    // Create a new workbook
    const wb = xlsx.utils.book_new();
    const ws = xlsx.utils.json_to_sheet(data);
    xlsx.utils.book_append_sheet(wb, ws, 'Expense');

    // Write the workbook to a buffer
    const excelBuffer = xlsx.write(wb, { bookType: 'xlsx', type: 'buffer' });

    // Set headers to download the file
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', 'attachment; filename=expense_details.xlsx');
    res.setHeader('Content-Length', excelBuffer.length);

    // Send the file buffer as the response
    res.end(excelBuffer);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};
