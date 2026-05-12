const express = require("express");
const cors = require("cors");
const app = express();
require("dotenv").config();

// CORS middleware
app.use(cors());

app.get("/", (req, res) => {
  res.json({ message: "Hello World from Express 🚀 as Serverless API!" });
});

// API main route
app.use("/api", require("./routes"));

// Run only when executed directly (local dev)
if (require.main === module) {
  const PORT = 3000; // Change this if necessary
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

// Export for Vercel
module.exports = app;