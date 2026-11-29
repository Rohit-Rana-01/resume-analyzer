
const multer = require('multer');
const crypto = require('crypto');
const path = require('path');

// Where uploaded files will be stored
const uploadPath = path.join(__dirname, '../../uploads');

const storage = multer.diskStorage({

    destination: (req, file, cb) => {
        cb(null, uploadPath);
    },

    filename: (req, file, cb) => {
        const uniqueName = crypto.randomUUID() + '.pdf';
        cb(null, uniqueName);
    }

});

// Accept PDF files only
const fileFilter = (req, file, cb) => {

    if (file.mimetype === 'application/pdf') {
        cb(null, true);
    } else {
        cb(new Error('Only PDF files are allowed'), false);
    }

};

// Configure multer
const upload = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024
    }
});

module.exports = upload;
