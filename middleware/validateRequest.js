const validateExpense = (req, res, next) => {
  const { amount, category, date, description } = req.body;
  const errors = [];

  if (amount === undefined || amount === null) {
    errors.push('Amount is required.');
  } else if (typeof amount !== 'number' || isNaN(amount)) {
    errors.push('Amount must be a valid number.');
  } else if (amount < 0) {
    errors.push('Amount cannot be negative.');
  }

  if (!category || typeof category !== 'string' || category.trim() === '') {
    errors.push('Category is required.');
  }

  if (date && isNaN(Date.parse(date))) {
    errors.push('Please provide a valid date.');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors
    });
  }

  next();
};

module.exports = {
  validateExpense
};
