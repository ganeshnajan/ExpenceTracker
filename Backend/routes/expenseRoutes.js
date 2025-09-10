const express = require("express");

const {
    addExpense,
    getExpense,
    deleteExpense,
    downloadExpenseExcel
} = require("../controllers/expenseController.js");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/add", protect, addExpense);
router.get("/get", protect, getExpense);
router.get("/downloadexcel", protect, downloadExpenseExcel);
router.delete("/:id", protect, deleteExpense);


module.exports = router;



