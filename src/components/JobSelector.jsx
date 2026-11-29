
import "./JobSelector.css"

function JobSelector({ role, onRoleChange }) {
  return (
    <div className="jobselector">
      <h3>2. Select your job role</h3>

      <select value={role} onChange={(e) => onRoleChange(e.target.value)}>
        <option value="">Choose a role</option>
        <option value="Data Scientist">Data Scientist </option>
        <option value="Frontend Developer">Frontend Developer</option>
        <option value="Backend Developer">Backend Developer</option>
      </select>
    </div>
  );
}

export default JobSelector;
