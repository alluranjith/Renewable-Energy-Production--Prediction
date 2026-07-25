import { Link } from "react-router-dom";
import "../App.css"
function Sidebar() {
  return (
    <div className="sidebar">

      <h2>Dashboard</h2>

      <ul>

        <li>
          <Link to="/dashboard">
            📊 Dashboard
          </Link>
        </li>

        <li>
          <Link to="/prediction">
            ⚡ Prediction
          </Link>
        </li>

        <li>
          <Link to="/about">
            ℹ About
          </Link>
        </li>

        <li>
          <Link to="/contact">
            📞 Contact
          </Link>
        </li>

      </ul>

    </div>
  );
}

export default Sidebar;