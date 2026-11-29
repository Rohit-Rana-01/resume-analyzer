
import { useState } from "react";
import ResumeUpload from "./ResumeUpload";
import JobSelector from "./JobSelector";
import Result from "./Result";
import "./AnalyzerCard.css"

function AnalyzerCard() {

  const [resume, setResume] = useState(null);
  const [role, setRole] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleAnalyze = async () => {

    if (!resume || !role) {
      setError("Please upload your resume and select a job role.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setResult(null);

      const formData = new FormData();

      formData.append("resume", resume);
      formData.append("role", role);

      const response = await fetch(
        "http://localhost:5000/api/resume/analyze",
        {
          method: "POST",
          body: formData
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Resume analysis failed");
      }

      setResult(data);

    } catch (error) {
      console.error("Frontend error:", error);
      setError(error.message);

    } finally {
      setLoading(false);
    }
  };

  return (
    <>
    <div className="analyzer-card">

      <ResumeUpload onFileSelect={setResume} />

      <JobSelector role={role} onRoleChange={setRole} />

      {error && <p>{error}</p>}

      <button onClick={handleAnalyze} disabled={loading}>
        {loading ? "Analyzing..." : "Analyze Resume"}
      </button>

    </div>

    <Result result={result} />
    </>
  );
}

export default AnalyzerCard;
