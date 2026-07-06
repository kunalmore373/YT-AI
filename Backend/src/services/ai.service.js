const { GoogleGenAI } = require("@google/genai");
const dotenv = require("dotenv");
const {z} = require ("zod") ;
const {zodToJsonSchema} = require("zod-to-json-schema");

dotenv.config();

const apiKey = process.env.GOOGLE_API_KEY || process.env.GEMINI_API_KEY;
const ai = new GoogleGenAI({ apiKey });


const interviewReportSchema = z.object({
    matchScore: z.number().min(0).max(100).describe("The match score between the candidate's profile and the job description, expressed as a percentage."),
    technicalQuestions : z.array(z.object({
        question: z.string().describe("The technical question asked during the interview."),
        intention: z.string().describe("The intention behind the question, e.g., to assess problem-solving skills, coding ability, etc."),
        answer: z.string().describe("How to answer the question effectively, including key points to cover and common pitfalls to avoid."),
    }).describe("A list of technical questions asked during the interview, along with their intentions and suggested answers."))
    ,
    behavioralQuestions : z.array(z.object({
        question: z.string().describe("The behavioral question asked during the interview."),
        intention: z.string().describe("The intention behind the question, e.g., to assess teamwork, leadership, communication skills, etc."),
        answer: z.string().describe("How to answer the question effectively, including key points to cover and common pitfalls to avoid."),
    }).describe("A list of behavioral questions asked during the interview, along with their intentions and suggested answers.")),
    skillGaps : z.array(z.object({
        skill: z.string().describe("The specific skill or knowledge area where the candidate has a gap."),
        severity: z.enum(['low', 'medium', 'high']).describe("The severity of the skill gap, indicating how critical it is to address."),
    }).describe("A list of skill gaps identified in the candidate's profile, along with their severity levels.")),
    preparationPlan : z.array(z.object({
        day: z.number().describe("The day number in the preparation plan, indicating the sequence of preparation."),
        topics: z.array(z.string()).describe("The specific topics to focus on for that day, aligned with the identified skill gaps."),
        tasks: z.array(z.string()).describe("The tasks or exercises to complete for that day, designed to reinforce learning and practice skills."),
    }).describe("A list of preparation steps, including daily focus areas and tasks to address identified skill gaps."))
})

async function generateInterviewReport ({ selfDescription, resumeData , jobDescription }) {
    try {
        if (!selfDescription || !jobDescription) {
            throw new Error("selfDescription and jobDescription are required");
        }

        const prompt = `
            You are an expert interview preparation coach. Analyze the candidate's profile against the job description and generate a comprehensive interview preparation report.

            CANDIDATE PROFILE:
            Self Description: ${selfDescription}

            Resume Data: ${resumeData || "No resume provided"}

            JOB DESCRIPTION:
            ${jobDescription}

            Based on the above, generate a detailed interview report in JSON format with:
            1. A match score (0-100) between the candidate and job
            2. Technical questions they might be asked
            3. Behavioral questions they might be asked
            4. Identified skill gaps
            5. A personalized preparation plan

            Ensure all responses are thorough, specific, and actionable.
            `;

        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash",
            contents: [prompt],
            generationConfig: {
                responseMimeType: "application/json",
                responseSchema: zodToJsonSchema(interviewReportSchema),
            }
        })

        return (JSON.parse(response.text)) ;

    } catch (error) {
        console.error("Error generating interview report:", error.message);
        throw error;
    }
}



module.exports = {
    generateInterviewReport
};