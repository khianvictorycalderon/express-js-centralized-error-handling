const express = require("express");
const router = express.Router();
const pool = require("./db");
const databaseHandler = require("./handler");

router.get("/", databaseHandler(async (req, res) => {

    const result = await pool.query(`SELECT * FROM users`);

    res.status(200).json({
        message: "Success",
        users: result.rows
    });

}));
module.exports = router;