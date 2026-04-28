const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const demoRoutes = require("./routes/demo.route");

dotenv.config();
connectDB();

const app = express();
app.use(express.json());
app.use("/api", demoRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
