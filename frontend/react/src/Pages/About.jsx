import React from "react";
import "../App.css";

function About() {
  return (
    <div className="about">

      <div className="about-header">
        <h1>About Our Project</h1>
        <p>
          Renewable Energy Production Forecasting System using Machine Learning
        </p>
      </div>

      <div className="about-container">

        <div className="about-card">
          <h2>Project Overview</h2>
          <p>
            Renewable Energy Production Forecasting System predicts future
            energy generation from renewable sources such as Solar and Wind
            using Machine Learning techniques. It helps organizations,
            industries, and power stations make better decisions regarding
            energy planning and distribution.
          </p>
        </div>

        <div className="about-card">
          <h2>Objectives</h2>

          <ul>
            <li>Predict renewable energy production accurately.</li>
            <li>Improve energy management.</li>
            <li>Reduce forecasting errors.</li>
            <li>Support sustainable energy planning.</li>
            <li>Provide real-time prediction through a web application.</li>
          </ul>

        </div>

        <div className="about-card">
          <h2>Machine Learning Model</h2>

          <p>
            This project uses the <strong>Random Forest Regressor</strong> to
            forecast renewable energy production based on weather conditions,
            seasonal information, and historical production data.
          </p>

        </div>

        <div className="about-card">

          <h2>Technology Stack</h2>

          <div className="tech-grid">

            <div className="tech-item">React JS</div>

            <div className="tech-item">Flask</div>

            <div className="tech-item">Python</div>

            <div className="tech-item">Random Forest</div>

            <div className="tech-item">Pandas</div>

            <div className="tech-item">Scikit-Learn</div>

            <div className="tech-item">NumPy</div>

            <div className="tech-item">Joblib</div>

          </div>

        </div>

        <div className="about-card">

          <h2>Benefits</h2>

          <ul>

            <li>High prediction accuracy.</li>

            <li>Easy-to-use dashboard.</li>

            <li>Supports renewable energy planning.</li>

            <li>Improves operational efficiency.</li>

            <li>Interactive web interface.</li>

          </ul>

        </div>

        <div className="about-card">

          <h2>Future Scope</h2>

          <p>
            The system can be extended using Deep Learning models,
            real-time IoT sensor data, weather APIs, and cloud deployment
            to provide live renewable energy forecasting.
          </p>

        </div>

      </div>

    </div>
  );
}

export default About;