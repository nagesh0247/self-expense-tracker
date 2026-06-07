const express = require('express');
const router = express.Router();

const {
  addExpense,
  getAllExpenses,
  updateExpense,
  deleteExpense,
  getExpensesByCategory
} = require('../controllers/expenseController');

const { validateExpense } = require('../middleware/validateRequest');

router.route('/')
  .post(validateExpense, addExpense)
  .get(getAllExpenses);

router.route('/category/:category')
  .get(getExpensesByCategory);

router.route('/:id')
  .put(validateExpense, updateExpense)
  .delete(deleteExpense);

module.exports = router;
