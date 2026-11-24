import "./Result.css"
function Result() {
  return (
    <div className="result-container">

      
      <div className="target-role">
        <h2>Resume Analysis Results</h2>
        <p>Target Role: Data Scientist</p>
      </div>

      {/* Match Score */}
      <div className="match-score">
        <h3>Resume Match Score</h3>
        <div className="score">78%</div>
        <p>Your resume matches the selected role.</p>
      </div>

      {/* Skills Found */}
      <div className="skills-found">
        <h3>Skills Found</h3>
        <div className="skill-list">
          <span>Python</span>
          <span>NumPy</span>
          <span>Pandas</span>
          <span>SQL</span>
          <span>Matplotlib</span>
          <span>Scikit-learn</span>
        </div>
      </div>

      {/* Missing Skills */}
      <div className="missing-skills">
        <h3>Skills to Improve</h3>
        <div className="skill-list">
          <span>Deep Learning</span>
          <span>TensorFlow</span>
          <span>Statistics</span>
          <span>Flask</span>
        </div>
      </div>

      {/* Recommendations */}
      <div className="recommendations">
        <h3>Improvement Suggestions</h3>
        <ul>
          <li>Strengthen your knowledge of machine learning algorithms.</li>
          <li>Build projects using Flask and deploy them.</li>
          <li>Improve your statistical concepts.</li>
        </ul>
      </div>

    </div>
  );
}

export default Result;
