const mongoose = require("mongoose");
const colors = require("colors");

const connect = () => {
  mongoose
    .connect("mongodb://127.0.0.1:27017/cabique")
    .then(() => {
      console.log("DB Connect successfully".bgWhite.cyan);
    })
    .catch((err) => {
      console.log("Error in db connection", err);
    });
};

module.exports = connect;
