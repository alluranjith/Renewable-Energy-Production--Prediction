import React from "react";
import { Link } from "react-router-dom";
import "../App.css";

import hero from "../assets/hero.jpg";

function Home() {
  return (
    <div className="home">

      {/* Hero Section */}

      <section className="hero">

        <div className="hero-left">

          <h1>
            Renewable Energy
            <br />
            Production Forecasting
          </h1>

          <p>
            Predict future renewable energy production using
            Machine Learning. Our intelligent forecasting system
            helps analyze solar and wind energy production
            accurately and efficiently.
          </p>

          <div className="hero-buttons">

            <Link to="/prediction">
              <button className="btn-primary">
                Predict Now
              </button>
            </Link>

            <Link to="/dashboard">
              <button className="btn-secondary">
                Dashboard
              </button>
            </Link>

          </div>

        </div>

        <div className="hero-right">

          <img src={hero} alt="Renewable Energy"/>

        </div>

      </section>

      {/* Features */}

      <section className="features">

        <h2>Project Features</h2>

        <div className="feature-container">

          <div className="feature-card">
            <h3>⚡ Energy Prediction</h3>
            <p>
              Predict renewable energy production using
              Machine Learning.
            </p>
          </div>

          <div className="feature-card">
            <h3>📊 Dashboard</h3>
            <p>
              Interactive dashboard with production analytics
              and reports.
            </p>
          </div>

          <div className="feature-card">
            <h3>🌍 Clean Energy</h3>
            <p>
              Promote sustainable and eco-friendly energy
              management.
            </p>
          </div>

          <div className="feature-card">
            <h3>🤖 AI Powered</h3>
            <p>
              Random Forest Machine Learning model for
              high prediction accuracy.
            </p>
          </div>

        </div>

      </section>

      {/* Technologies */}

      <section className="technology">

        <h2>Technology Stack</h2>

        <div className="tech-container">

          <div className="tech-box">React JS</div>

          <div className="tech-box">Flask</div>

          <div className="tech-box">Random Forest</div>

          <div className="tech-box">Python</div>

          <div className="tech-box">Pandas</div>

          <div className="tech-box">Scikit-Learn</div>

        </div>

      </section>

    </div>
  );
}

export default Home;