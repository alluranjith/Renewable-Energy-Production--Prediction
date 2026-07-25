import Sidebar from "../components/Sidebar";
import Card from "../components/Card";
import "../App.css"
function Dashboard() {
  return (
    <div className="dashboard">

      <Sidebar />

      <div className="dashboard-content">

        <h1>Dashboard</h1>

        <div className="cards">

          <Card
            title="Today's Production"
            value="6520 MW"
            icon="⚡"
          />

          <Card
            title="Wind Energy"
            value="3200 MW"
            icon="🌬"
          />

          <Card
            title="Solar Energy"
            value="3320 MW"
            icon="☀"
          />

          <Card
            title="Accuracy"
            value="98%"
            icon="📈"
          />

        </div>

      </div>

    </div>
  );
}

export default Dashboard;