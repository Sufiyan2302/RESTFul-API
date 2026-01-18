const mongoose = require("mongoose");
async function connectMDB(url) {
  return mongoose
    .connect(url)
    .then(() => console.log("MongoDB Connect successful"))
    .catch((err) => console.log(err));
}

module.exports = {
  connectMDB,
};
