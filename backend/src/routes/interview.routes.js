const {
  generateInterviewReportController,
  getInterviewReportByIdController,
  getAllInterviewController,
  generateResumePdfController,
} = require("../controllers/interview.controller");
const authMiddlleware = require("../middlewares/auth.middleware");
const upload = require("../middlewares/file.middleware");
const { Router } = require("express");

const interviewRouter = Router();

/**
 * @route POST /api/interview
 * @description Generate an interview report on the basis of user self description,resume pdf and   job description
 * @access Private
 */
interviewRouter.post(
  "/",
  authMiddlleware.auth,
  upload.single("resume"),
  generateInterviewReportController,
);

/**
 * @route GET /api/interview/report/:interviewId
 * @description Get interview report by interviewid
 * @access private
 */
interviewRouter.get(
  "/report/:interviewId",
  authMiddlleware.auth,
  getInterviewReportByIdController,
);

/**
 * @route GET /api/interview
 * @description Get all interview reports of logged in user
 * @access private
 */
interviewRouter.get("/", authMiddlleware.auth, getAllInterviewController);

/**
 * @route GET /api/interview/resume/pdf
 * @description generate resume pdf on the basis of user self description, resume content and job description.
 * @access private
 */
interviewRouter.post(
  "/resume/pdf/:interviewReportId",
  authMiddlleware.auth,
  generateResumePdfController,
);

module.exports = interviewRouter;
