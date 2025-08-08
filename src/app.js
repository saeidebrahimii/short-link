require("dotenv").config();
const express = require("express");
const { indexRoutes } = require("./routes");
const app = express();
app.use(indexRoutes);

module.exports = app;
