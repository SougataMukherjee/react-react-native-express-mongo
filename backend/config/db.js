// const mongoose = require("mongoose");
// console.log("🔎 Checking MONGODB_URI:", process.env.COURSE_DB_URI);

// const connectDB = async () => {
//   try {
//     console.log("🔄 Connecting to MongoDB...");
//     const courseDBConnection = await mongoose
//       .createConnection(process.env.COURSE_DB_URI)
//       .asPromise();
//     console.log("✅ Connected to userDB and courseDB");

//     console.log("🔄 Connecting to userDB...");
//     const userDBConnection = await mongoose
//       .createConnection(process.env.COURSE_DB_URI)
//       .asPromise();
//     console.log("✅ Connected to userDB");

//     return { courseDBConnection, userDBConnection };
//   } catch (err) {
//     console.error("❌ MongoDB Connection Error:", err.message);
//     console.error("Full error:", err);
//     process.exit(1);
//   }
// };

// module.exports = connectDB;

const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    console.log("🔄 Connecting to MongoDB...", process.env.COURSE_DB_URI);
    const connection = await mongoose.connect(process.env.COURSE_DB_URI);
    console.log("✅ Connected to MongoDB");

    return connection.connection;
  } catch (err) {
    console.error("❌ MongoDB Connection Error:", err.message);
    console.error("Full error:", err);
    process.exit(1);
  }
};

module.exports = connectDB;
