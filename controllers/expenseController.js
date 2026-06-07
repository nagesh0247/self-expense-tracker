const Expense = require('../models/Expense');

/**
 * @desc    Add a new expense
 * @route   POST /api/expenses
 * @access  Public
 */
exports.addExpense = async (req, res, next) => {
  try {
    const { amount, category, date, description } = req.body;

    const newExpense = new Expense({
      amount,
      category,
      date: date || new Date(),
      description
    });

    const savedExpense = await newExpense.save();

    res.status(201).json({
      success: true,
      message: 'Expense added successfully',
      data: savedExpense
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    View all expenses
 * @route   GET /api/expenses
 * @access  Public
 */
exports.getAllExpenses = async (req, res, next) => {
  try {
    const expenses = await Expense.find().sort({ date: -1 });

    res.status(200).json({
      success: true,
      count: expenses.length,
      data: expenses
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update an expense by ID
 * @route   PUT /api/expenses/:id
 * @access  Public
 */
exports.updateExpense = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { amount, category, date, description } = req.body;

    const expense = await Expense.findById(id);

    if (!expense) {
      res.status(404);
      throw new Error('Expense not found');
    }

    expense.amount = amount;
    expense.category = category;
    expense.date = date || expense.date;
    expense.description = description !== undefined ? description : expense.description;

    const updatedExpense = await expense.save();

    res.status(200).json({
      success: true,
      message: 'Expense updated successfully',
      data: updatedExpense
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete an expense by ID
 * @route   DELETE /api/expenses/:id
 * @access  Public
 */
exports.deleteExpense = async (req, res, next) => {
  try {
    const { id } = req.params;

    const deletedExpense = await Expense.findByIdAndDelete(id);

    if (!deletedExpense) {
      res.status(404);
      throw new Error('Expense not found');
    }

    res.status(200).json({
      success: true,
      message: 'Expense deleted successfully',
      data: deletedExpense
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Filter expenses by Category
 * @route   GET /api/expenses/category/:category
 * @access  Public
 */
exports.getExpensesByCategory = async (req, res, next) => {
  try {
    const { category } = req.params;

    const expenses = await Expense.find({
      category: { $regex: new RegExp('^' + category + '$', 'i') }
    }).sort({ date: -1 });

    res.status(200).json({
      success: true,
      count: expenses.length,
      data: expenses
    });
  } catch (error) {
    next(error);
  }
};
