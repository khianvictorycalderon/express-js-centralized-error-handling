const express = require("express");
const router = express.Router();

router.get("/", (req, res, next) => {
    const users = await pool.query(`
        SELECT * FROM users;
    `);
    res.json(users);
});

module.exports = router;