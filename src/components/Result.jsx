
import "./Result.css"
function Result({ result }) {

  if (!result) {
    return null;
  }

  return (
    <div className="result-container">

      
      <div className="target-role">
        <h2>Resume Analysis Results</h2>
        <p>Target Role: {result.role}</p>
      </div>

      {/* Match Score */}
      <div className="match-score">
        <h3>Resume Match Score</h3>
        <div className="score">{result.score}%</div>
        <p>Your resume matches the selected role.</p>
      </div>

      {/* Skills Found */}
      <div className="skills-found">
        <h3>Skills Found</h3>
        <div className="skill-list">
          {result.matchedSkills.map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </div>

      {/* Missing Skills */}
      <div className="missing-skills">
        <h3>Skills to Improve</h3>
        <div className="skill-list">
          {result.missingSkills.map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </div>

    </div>
  );
}

export default Result;
  