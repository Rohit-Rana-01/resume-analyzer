
import Navbar from "./components/Navbar";
import "./App.css";

function App() {
  return (
    <div className="app">
      <Navbar />

      <main className="main-container">

        {/* Hero Section */}
        <section className="hero">
          <span className="hero-tag">
            SMART RESUME ANALYSIS </span>

          <h1>Make your resume stand out.</h1>

          <p> Analyze your resume and discover how well
            it matches your dream job.</p>
        </section>

        {/* Resume Analyzer Section */}
        <section className="analyzer-card">

          <h3>1. Upload your resume</h3>

          <div className="upload-box">
            <div className="upload-icon">📄</div>

            <h4>Drop your PDF resume here</h4>

            <p>or browse files · PDF format</p>

            <input type="file" accept=".pdf" />
          </div>

          <h3>2. Select your target job role</h3>

          <select className="job-select">
            <option value="">Choose a job role</option>
            <option value="data-scientist">Data Scientist</option>
            <option value="data-analyst">Data Analyst</option>
            <option value="ml-engineer">Machine Learning Engineer</option>
            <option value="frontend-developer">Frontend Developer</option>
            <option value="backend-developer">Backend Developer</option>
            <option value="software-engineer">Software Engineer</option>
          </select>

          <button className="analyze-btn">
            Analyze My Resume
          </button>

        </section>

        {/* Features */}
        <section className="features">
          <p>Your analysis will include</p>

          <div className="feature-tags">
            <span>Match Score</span>
            <span>Skills Found</span>
            <span>Skill Gaps</span>
          </div>
        </section>

      </main>
    </div>
  );
}

export default App;
