const User = require('../models/User');
const { sendSuccess, sendError } = require('../utils/response');

const getUsers = async (req, res, next) => {
  try {
    const users = await User.find();
    sendSuccess(res, users);
  } catch (err) {
    next(err);
  }
};

module.exports = { getUsers };
