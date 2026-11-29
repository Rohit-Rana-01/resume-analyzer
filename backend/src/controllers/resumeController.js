
const fs = require('fs');

const extractTextFromPDF = require('../services/pdfExtractor');
const cleanText = require('../services/textCleaner');
const extractSkills = require('../services/skillExtractor');
const compareSkills = require('../services/skillComparator');
const calculateScore = require('../services/scoreCalculator');

const ROLE_PROFILES = require('../data/roleProfiles');

// Test controller
const testResume = (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Resume controller is working!'
    });
};

// Resume analysis controller
const analyzeResume = async (req, res) => {

    // Check whether a file was uploaded
    if (!req.file) {
        return res.status(400).json({
            success: false,
            message: 'Please upload a PDF resume'
        });
    }

    try {
        // 1. Get uploaded PDF path
        const filePath = req.file.path;

        // 2. Get selected job role
        const { role } = req.body;

        // 3. Get required skills for selected role
        const requiredSkills = ROLE_PROFILES[role];

        if (!requiredSkills) {
            return res.status(400).json({
                success: false,
                message: 'Invalid job role selected'
            });
        }

        // 4. Extract text from PDF
        const extractedText = await extractTextFromPDF(filePath);

        // 5. Clean extracted text
        const cleanedText = cleanText(extractedText);

        // 6. Extract skills from resume
        const resumeSkills = extractSkills(
            cleanedText,
            requiredSkills
        );

        // 7. Compare skills
        const { matchedSkills, missingSkills } =
            compareSkills(resumeSkills, requiredSkills);

        // 8. Calculate match score
        const score = calculateScore(
            matchedSkills,
            requiredSkills
        );

        // 9. Send response
        return res.status(200).json({
            success: true,
            role,
            score,
            matchedSkills,
            missingSkills
        });

    } catch (error) {
        console.error('Resume analysis error:', error);

        return res.status(500).json({
            success: false,
            message: 'Something went wrong while analyzing resume'
        });

    } finally {
        // 10. Delete temporary uploaded PDF
        if (req.file) {
            fs.unlink(req.file.path, (err) => {
                if (err) {
                    console.error('File cleanup error:', err);
                }
            });
        }
    }
};

module.exports = {
    testResume,
    analyzeResume
};
    