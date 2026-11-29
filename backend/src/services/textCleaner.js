const cleanText = (text) => {

    const cleanedText = text
        .toLowerCase()
        .replace(/\s+/g, ' ')
        .trim();

    return cleanedText;
};

module.exports = cleanText;