const calculateScore = (matchedSkills, requiredSkills) => {

    if (requiredSkills.length === 0) {
        return 0;
    }

    const score = (matchedSkills.length / requiredSkills.length) * 100;

    return Math.round(score);
};

module.exports = calculateScore;