const router = require("express").Router();
const { Signup, Login, Verify, Logout } = require("../controllers/AuthController");

router.post("/signup", Signup);
router.post("/login", Login);
router.post("/verify", Verify);
router.post("/logout", Logout);

module.exports = router;