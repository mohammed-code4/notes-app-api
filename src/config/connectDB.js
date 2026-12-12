const { connect } = require("mongoose");
const connectDB = async () => {
  try {
    await connect(process.env.MONGO_URL);
    console.log("Connected to DB Success.");
  } catch (error) {
    console.log("Connected to DB Failed!", error);
    throw new Error(error);
  }
};

module.exports = connectDB;
