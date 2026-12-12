const { connect } = require("mongoose");
const connectDB = async () => {
  try {
    await connect("mongodb://localhost:27017/notes-app");
    console.log("Connected to DB Success.");
  } catch (error) {
    console.log("Connected to DB Failed!", error);
    throw new Error(error);
  }
};

module.exports = connectDB;
