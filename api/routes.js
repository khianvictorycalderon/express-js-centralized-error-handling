const express = require("express");
const router = express.Router();
const pool = require("./db");

router.get("/", (req, res, next) => {
    const users = await pool.query(`
        SELECT * FROM users;
    `);
    res.status(200).json({
        message: "Success",
        users
    });
});

module.exports = router;