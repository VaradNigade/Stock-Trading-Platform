const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { UserModel } = require("../model/UserModel");
const { createSecretToken } = require("../util/SecretToken");

// httpOnly: page scripts cannot read the cookie
const cookieOptions = { httpOnly: true, sameSite: "lax" };
const isText = (v) => typeof v === "string" && v.trim() !== "";

// used by both signup and login
const sendToken = (res, user, status) => {
  res.cookie("token", createSecretToken(user._id), {
    ...cookieOptions,
    maxAge: 3 * 24 * 60 * 60 * 1000,
  });
  res.status(status).json({ success: true, username: user.username });
};

module.exports.Signup = async (req, res) => {
  try {
    const { username, email, password } = req.body || {};
    if (!isText(username) || !isText(email) || !isText(password) || password.length < 8) {
      return res.status(400).json({ message: "Fill all fields. Password needs 8+ characters." });
    }
    const exists = await UserModel.findOne({
      $or: [{ username: username.trim() }, { email: email.trim().toLowerCase() }],
    });
    if (exists) {
      return res.status(409).json({ message: "Username or email already in use" });
    }
    const user = await UserModel.create({ username, email, password });
    sendToken(res, user, 201);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Signup failed" });
  }
};

module.exports.Login = async (req, res) => {
  try {
    const { username, password } = req.body || {};
    if (!isText(username) || !isText(password)) {
      return res.status(400).json({ message: "Fill all fields" });
    }
    const user = await UserModel.findOne({ username: username.trim() });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: "Wrong username or password" });
    }
    sendToken(res, user, 200);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Login failed" });
  }
};

module.exports.Verify = async (req, res) => {
  try {
    const { id } = jwt.verify(req.cookies.token, process.env.TOKEN_KEY);
    const user = await UserModel.findById(id);
    if (!user) return res.json({ status: false });
    res.json({ status: true, username: user.username });
  } catch {
    res.json({ status: false });
  }
};

module.exports.Logout = (req, res) => {
  res.clearCookie("token", cookieOptions);
  res.json({ success: true });
};