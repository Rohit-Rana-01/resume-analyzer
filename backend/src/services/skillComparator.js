const compareSkills = (resumeSkills, requiredSkills) => {

    const matchedSkills = requiredSkills.filter(skill =>
        resumeSkills.includes(skill)
    );

    const missingSkills = requiredSkills.filter(skill =>
        !resumeSkills.includes(skill)
    );

    return {
        matchedSkills,
        missingSkills
    };
};

module.exports = compareSkills;