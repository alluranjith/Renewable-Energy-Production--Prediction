import { Link } from "react-router-dom";
import "../App.css";
function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <h2>⚡ Energy Forecast</h2>
      </div>

      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/dashboard">Dashboard</Link></li>
        <li><Link to="/prediction">Prediction</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;