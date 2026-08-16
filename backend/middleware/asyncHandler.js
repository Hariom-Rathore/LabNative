const mongoose = require('mongoose');

exports.asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

exports.checkDBConnection = (req, res, next) => {
  const state = mongoose.connection.readyState;
  const states = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting',
    4: 'uninitialized',
  };

  if (state !== 1) {
    return res.status(503).json({
      message: `Database is ${states[state] || 'unavailable'}. Please try again in a few moments.`,
      dbState: states[state] || state,
    });
  }

  next();
};
