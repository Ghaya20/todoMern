const mongoose = require("mongoose");

async function getDatabase() {
  await mongoose
    .connect("mongodb://localhost:27017/todoApp")
    .then(() => {
      console.log("DB connected");
    })
    .catch((err) => {
      console.log("not connected");
    });
}
module.exports ={getDatabase};
