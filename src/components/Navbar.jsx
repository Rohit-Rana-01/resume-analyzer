
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
      <span>Resume Insights</span>
      </div>

      <div className="nav-links">
        <a href="#upload-box">Start</a>
        <a href="#features">Features</a>
        <a href="#about">About</a>
      </div>
    </nav>
  );
}

export default Navbar;
