const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const methodOverride = require("method-override");
const studentRoutes = require("./routes/studentRoutes");

const app = express();

mongoose.connect("mongodb://localhost:27017/marksheetDB")
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));

app.set("view engine", "ejs");
app.use(bodyParser.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static("public"));

app.use("/", studentRoutes);

app.listen(5000, () => console.log("Server started at http://localhost:5000"));
