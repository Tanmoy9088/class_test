require("dotenv").config();
const express = require("express");
const DbConnect = require("./src/config/dbConnection/dbCon");
const ProductRoute = require("./src/router/product.route");

const app = express();
const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

DbConnect();

app.set("view engine");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", ProductRoute);

const Port = process.env.PORT;
app.listen(Port, () => {
  console.log(`server is running on ${Port}`);
});
