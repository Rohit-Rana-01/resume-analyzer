
import ResumeUpload from "./ResumeUpload";
import JobSelector from "./JobSelector";
import "./AnalyzerCard.css"

function AnalyzerCard() {
  return (
    <div className="analyzer-card">

      <ResumeUpload />

      <JobSelector />

      <button>Analyze Resume</button>

    </div>
  );
}

export default AnalyzerCard;