require("dotenv").config();
const express = require("express");
const cors = require("cors");

const connectDB = require("./config/database");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/products", require("./routes/productRoutes"));
app.use("/categories", require("./routes/categoryRoutes"));

app.listen(process.env.PORT, () =>
  console.log(`Server running on port ${process.env.PORT}`)
);