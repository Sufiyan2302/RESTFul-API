const express = require("express");
const path = require("path");
const MDBconnect = require("./connection");
const { type } = require("os");
const UserRouter = require("./Routes/routes");

const app = express();

//middle ware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname)));

MDBconnect.connectMDB("mongodb://localhost:27017/MockDb");

app.use(UserRouter);
app.listen(3001, () => {
  console.log("Server running at http://localhost:3001");
});
