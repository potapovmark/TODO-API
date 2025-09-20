const validateTodo = (req, res, next) => {
  const { title, description, completed, priority, dueDate } = req.body;
  const errors = [];

  if (req.method === 'POST') {
    if (!title) {
      errors.push('Title is required');
    } else if (typeof title !== 'string') {
      errors.push('Title must be a string');
    } else if (title.length < 1 || title.length > 200) {
      errors.push('Title must be between 1 and 200 characters');
    }
  }

  if (title !== undefined) {
    if (typeof title !== 'string') {
      errors.push('Title must be a string');
    } else if (title.length < 1 || title.length > 200) {
      errors.push('Title must be between 1 and 200 characters');
    }
  }

  if (description !== undefined) {
    if (typeof description !== 'string') {
      errors.push('Description must be a string');
    } else if (description.length > 1000) {
      errors.push('Description must not exceed 1000 characters');
    }
  }

  if (completed !== undefined && typeof completed !== 'boolean') {
    errors.push('Completed must be a boolean');
  }

  if (priority !== undefined) {
    const validPriorities = ['low', 'medium', 'high'];
    if (!validPriorities.includes(priority)) {
      errors.push('Priority must be one of: low, medium, high');
    }
  }

  if (dueDate !== undefined) {
    if (typeof dueDate !== 'string') {
      errors.push('Due date must be a string');
    } else {
      const date = new Date(dueDate);
      if (isNaN(date.getTime())) {
        errors.push('Due date must be a valid date');
      }
    }
  }

  if (errors.length > 0) {
    return res.status(400).json({
      error: 'Validation failed',
      details: errors
    });
  }

  next();
};

module.exports = {
  validateTodo
};
