const pdfParse = require('pdf-parse');
const { generateInterviewReport } = require('../services/ai.service');
const InterviewReportModel = require('../models/interviewReport.model');


async function generateInterviewReportController(req, res) {
    try{
        const { selfDescription,jobDescription } = req.body;
        const resumeFile = req.file; // Access the uploaded file from the request
        const resumeData = resumeFile ? await (new pdfParse.PDFParse(Uint8Array.from(resumeFile.buffer))).getText() : null; // Parse the PDF file if it exists
        const interviewReportByAi = await generateInterviewReport({
            selfDescription, 
            resumeData: resumeData ? resumeData.text : null, 
            jobDescription });
       
            const interviewReport = await InterviewReportModel.create({
                jobDescription: jobDescription,
                resume: resumeData ? resumeData.text : null,
                selfDescription: selfDescription,
                matchScore: interviewReportByAi.matchScore,
                technicalQuestions: interviewReportByAi.technicalQuestions,
                behavioralQuestions: interviewReportByAi.behavioralQuestions,
                skillGaps: interviewReportByAi.skillGaps,
                preparationPlan: interviewReportByAi.preparationPlan,
                userId: req.user._id // Assuming you have user authentication and the user ID is available in req.user
            });

            res.status(200).json({
                message: "Interview report generated successfully",
                interviewReport: interviewReport
            });
    }
    catch (error) {
        console.error("Error generating interview report:", error.message);
        res.status(500).json({ error: "Failed to generate interview report" });
    }
}

module.exports = {
    generateInterviewReportController
}