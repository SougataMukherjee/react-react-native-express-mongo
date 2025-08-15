const express = require("express");
const router = express.Router();
const controller = require("../controllers/courseController");

module.exports = (connection) => {
  controller.setCourseModel(connection); // inject courseDBConnection here

  router.route("/").get(controller.getCourses).post(controller.addCourse);
  router
    .route("/:id")
    .get(controller.getCourse)
    .put(controller.updateCourse)
    .delete(controller.deleteCourse);

  return router;
};
