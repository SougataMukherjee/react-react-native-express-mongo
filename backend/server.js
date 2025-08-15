// require("dotenv").config();
// const express = require("express");
// const cors = require("cors");
// const connectDB = require("./config/db");
// const courseRouter = require("./routes/courseRoutes");
// const createUserRouter = require("./routes/userRoutes");

// const app = express();
// app.use(cors());
// app.use(express.json());

// console.log("🛠️  Starting server...");

// let courseDBConnection;
// let userDBConnection;

// connectDB().then((connections) => {
//   courseDBConnection = connections.courseDBConnection;
//   userDBConnection = connections.userDBConnection;

//   console.log("✅ All DBs connected");

//   // Routes
//   app.use("/api/courses", courseRouter(courseDBConnection));
//   app.use("/api/users", createUserRouter(userDBConnection)); // ✅ dynamic user router

//   const PORT = process.env.PORT || 5000;
//   app.listen(PORT, () => {
//     console.log(`🚀 Server running on port ${PORT}`);
//   });
// });

// // Graceful shutdown
// process.on("SIGINT", async () => {
//   if (courseDBConnection) await courseDBConnection.close();
//   if (userDBConnection) await userDBConnection.close();
//   console.log("⛔ MongoDB connections closed due to app termination");
//   process.exit(0);
// });
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const courseRouter = require("./routes/courseRoutes");
const createUserRouter = require("./routes/userRoutes");

const app = express();
app.use(cors());
app.use(express.json());

console.log("🛠️  Starting server...");

let dbConnection;

connectDB().then((connection) => {
  dbConnection = connection;

  console.log("✅ DB connected");

  // Routes
  app.use("/api/courses", courseRouter(dbConnection));
  app.use("/api/users", createUserRouter(dbConnection)); // using same connection for both

  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
  });
});

// Graceful shutdown
process.on("SIGINT", async () => {
  if (dbConnection) await dbConnection.close();
  console.log("⛔ MongoDB connection closed");
  process.exit(0);
});
