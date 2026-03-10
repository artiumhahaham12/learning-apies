//imports
const express = require("express");
const app = express();
const productsRouter = require("./routes/products.route.js");
const categoriesRouter = require("./routes/categories.route.js");
//env
require("dotenv").config();
//setups
app.use(express.json());
const port = process.env.PORT || 8000;
//mongo
const connectDB = require("./config/db");
connectDB(process.env.MONGO_URI);
//routes

app.use("/api/v1/products", productsRouter);
app.use("/api/v1/categories", categoriesRouter);
//
app.listen(port, () => {
  console.log(`server started run on ${port}`);
});
