import "./JobSelector.css"

function JobSelector() {
  return (
    <div className="jobselector">
      <h3>2. Select your job role</h3>

      <select>
        <option value="">Choose a role</option>
        <option value="data-scientist">Data Scientist </option>
        <option value="developer">Software Developer</option>
      </select>
    </div>
  );
}

export default JobSelector;