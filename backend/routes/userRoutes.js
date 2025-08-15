const express = require("express");
const { registerUser } = require("../controllers/userController");

const createUserRouter = (userDBConnection) => {
  const router = express.Router();

  router.use((req, res, next) => {
    req.userDBConnection = userDBConnection;
    next();
  });

  router.post("/register", registerUser);

  return router;
};

module.exports = createUserRouter;
