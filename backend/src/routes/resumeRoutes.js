
const express = require('express');
const router = express.Router();

const upload = require('../middleware/uploadMiddleware');

const {
    testResume,
    analyzeResume
} = require('../controllers/resumeController');

router.get('/test', testResume);

router.post(
    '/analyze',
    upload.single('resume'),
    analyzeResume
);

module.exports = router;
