const { Pool } = require("pg");

const pool = new Pool({
    connectionString: process.env.DATABASEURL,
    ssl: process.env.NODE_ENV === "production"
        ? { rejectUnauthorized: false }
        : false
});

module.exports = pool;