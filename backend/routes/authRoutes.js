const express = require("express");
const { registerUser, login } = require("../controllers/authController");
const router = express.Router();



router.post("/register", registerUser)
router.post("/admin/login", (req, res) =>
    login(req, res, "admin")
);

router.post("/executive/login", (req, res) =>
    login(req, res, "executive")
);

router.post("/user/login", (req, res) =>
    login(req, res, "user")
);


module.exports = router