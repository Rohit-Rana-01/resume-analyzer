const extractSkills = (cleanedText, requiredSkills) => {

    const extractedSkills = requiredSkills.filter(skill =>
        cleanedText.includes(skill.toLowerCase())
    );

    return extractedSkills;
};

module.exports = extractSkills;