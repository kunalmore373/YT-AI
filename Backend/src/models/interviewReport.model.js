const mongoose = require('mongoose');

/**
 * - job description schema 
 * - resume text 
 * - self description 
 * 
 * - matchScore : Number 
 * 
 * -Technical Questions :
 *          [{
 *              question: String,
 *              answer: String,
 *              intention: String,
 *          }]
 * -Behavioral Questions :
 *          [{
 *              question: String,
 *             answer: String,
 *            intention: String,
 *          }]
 * 
 * -Skill gaps : [{
 *              skill: String,
 *              severity: {
 *                 type: String,
 *                enum: ['low', 'medium', 'high']
 *                  }
 *                ]}
 * 
 * -Prepartion plan :[{
 *          day: Number,
 *          topics: [String],
 *          tasks: [String] 
 *          }]
 */

const technicalQuestionSchema = new mongoose.Schema({
        question: {
            type: String ,
            required: [true, 'Question is required']
        },
        answer: {
            type: String ,
            required: [true, 'Answer is required']
        },
        intention: {
            type: String ,
            required: [true, 'Intention is required']
        }
    },
    {
        _id: false
    })

const behavioralQuestionSchema = new mongoose.Schema({
        question: {
            type: String ,
            required: [true, 'Question is required']
        },
        answer: {
            type: String ,
            required: [true, 'Answer is required']
        },
        intention: {    
            type: String ,
            required: [true, 'Intention is required']
        }
    },{
        _id: false
    })  

const skillGapSchema = new mongoose.Schema({
        skill: {
            type: String ,
            required: [true, 'Skill is required']
        },
        severity: { 
            type: String ,
            enum: ['low', 'medium', 'high']
        }
    },{
        _id: false
    })

const preparationPlanSchema = new mongoose.Schema({
        day: {
            type: Number ,
            required: [true, 'Day is required']
        },
        topics: [{
            type: String ,
            required: [true, 'Topics are required']
        }],
        tasks: [{
            type: String ,
            required: [true, 'Tasks are required']
        }]
    },{
        _id: false
    })

const interviewReportSchema = new mongoose.Schema({
    jobDescription :{
        type: String ,
        required: [true, 'Job description is required']
    },
    resume : {
        type: String ,
    },
    selfDescription : {
        type: String ,
    },
    matchScore : {
        type: Number ,
        min: [0, 'Match score must be at least 0'],
        max: [100, 'Match score cannot exceed 100'],
        required: [true, 'Match score is required'] 
    },
    technicalQuestions : [technicalQuestionSchema],
    behavioralQuestions : [behavioralQuestionSchema],
    skillGaps : [skillGapSchema],
    preparationPlan : [preparationPlanSchema],
    userId : {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: [true, 'User ID is required']
    }
},{
    timestamps: true
})

const InterviewReport = mongoose.model('InterviewReport', interviewReportSchema);

module.exports = InterviewReport;