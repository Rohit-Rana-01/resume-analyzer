import "./ResumeUpload.css";
function ResumeUpload() {
  return (
    <div className="resumeupload">
      <h3>1. Upload your resume</h3>
      <div className="uploadarea">
        <p id="icon">📄</p>
        <p>Browse file .Pdf format</p>
        <input type="file" accept=".pdf" />
      </div>
    </div>
  );
}

export default ResumeUpload;