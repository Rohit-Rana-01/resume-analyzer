
const fs = require('fs');
const { PDFParse } = require('pdf-parse');

const extractTextFromPDF = async (filePath) => {

    // 1. Read the PDF file
    const pdfBuffer = await fs.promises.readFile(filePath);

    // 2. Create PDFParse instance
    const parser = new PDFParse({
        data: pdfBuffer
    });

    try {
        // 3. Extract text from PDF
        const pdfData = await parser.getText();

        // 4. Return extracted text
        return pdfData.text;

    } finally {
        // 5. Release PDF parser resources
        await parser.destroy();
    }
};

module.exports = extractTextFromPDF;
