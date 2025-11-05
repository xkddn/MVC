const Users = require("../model/User.model");

exports.getUsers = async (req, res, next) => {
  try {
    const get_users = await Users.findAll();
    res.status(200).json(get_users);
  } catch (e) {
    next(e);
  }
};

exports.createUsers = async (req, res, next) => {
  try {
    const { name, email } = req.body;
    if (name === undefined || email === undefined) {
      return res.status(400).json({ error: "Le Nom et l'Email sont requis" });
    }
    const created_users = await Users.createOne({ name, email });
    return res.status(201).json(created_users);
  } catch (e) {
    next(e);
  }
};
