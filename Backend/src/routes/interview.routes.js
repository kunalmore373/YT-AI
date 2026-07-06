const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/auth.middleware");
const interviewController = require("../controllers/interview.controller");
const upload = require("../middleware/file.middleware");

const interviewRouter = express.Router();

/**
 * @route POST /api/interview/generate-report
 * @description Generate an interview report based on candidate's profile and job description
 * @access Private
 */

interviewRouter.post ( "/" , authMiddleware.authUser , upload.single('resume') , interviewController.generateInterviewReportController ) ;

module.exports = interviewRouter;

