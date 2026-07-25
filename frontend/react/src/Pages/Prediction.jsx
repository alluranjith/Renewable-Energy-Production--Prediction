import React, { useState } from "react";
import axios from "axios";
import "../App.css";

function Prediction() {

  const [formData, setFormData] = useState({
    Date: "",
    Start_Hour: "",
    End_Hour: "",
    Source: "Solar",
    Day_of_Year: "",
    Day_Name: "Monday",
    Month_Name: "January",
    Season: "Winter"
  });

  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    setLoading(true);

    try {

      const response = await axios.post(
        "http://127.0.0.1:5000/predict",
        {
          Date: formData.Date,
          Start_Hour: Number(formData.Start_Hour),
          End_Hour: Number(formData.End_Hour),
          Source: formData.Source,
          Day_of_Year: Number(formData.Day_of_Year),
          Day_Name: formData.Day_Name,
          Month_Name: formData.Month_Name,
          Season: formData.Season
        }
      );

      setPrediction(response.data.predicted_energy);

    } catch (error) {
      console.log(error.response?.data);
      console.log(error.response?.status);
      console.log(error.message);
      alert("Prediction Failed!");

      

    }

    setLoading(false);

  };

  return (

    <div className="prediction">

      <div className="prediction-container">

        <h1>Renewable Energy Prediction</h1>

        <form onSubmit={handleSubmit}>

          <label>Date</label>

          <input
            type="date"
            name="Date"
            value={formData.Date}
            onChange={handleChange}
            required
          />

          <label>Start Hour</label>

          <input
            type="number"
            name="Start_Hour"
            value={formData.Start_Hour}
            onChange={handleChange}
            required
          />

          <label>End Hour</label>

          <input
            type="number"
            name="End_Hour"
            value={formData.End_Hour}
            onChange={handleChange}
            required
          />

          <label>Energy Source</label>

          <select
            name="Source"
            value={formData.Source}
            onChange={handleChange}
          >
            <option>Solar</option>
            <option>Wind</option>
          </select>

          <label>Day Of Year</label>

          <input
            type="number"
            name="Day_of_Year"
            value={formData.Day_of_Year}
            onChange={handleChange}
            required
          />

          <label>Day Name</label>

          <select
            name="Day_Name"
            value={formData.Day_Name}
            onChange={handleChange}
          >
            <option>Monday</option>
            <option>Tuesday</option>
            <option>Wednesday</option>
            <option>Thursday</option>
            <option>Friday</option>
            <option>Saturday</option>
            <option>Sunday</option>
          </select>

          <label>Month</label>

          <select
            name="Month_Name"
            value={formData.Month_Name}
            onChange={handleChange}
          >
            <option>January</option>
            <option>February</option>
            <option>March</option>
            <option>April</option>
            <option>May</option>
            <option>June</option>
            <option>July</option>
            <option>August</option>
            <option>September</option>
            <option>October</option>
            <option>November</option>
            <option>December</option>
          </select>

          <label>Season</label>

          <select
            name="Season"
            value={formData.Season}
            onChange={handleChange}
          >
            <option>Winter</option>
            <option>Spring</option>
            <option>Summer</option>
            <option>Fall</option>
          </select>

          <button type="submit">

            {loading ? "Predicting..." : "Predict Energy"}

          </button>

        </form>

        {prediction !== null && (

          <div className="result">

            <h2>Prediction Result</h2>

            <h1>{prediction.toFixed(2)} MW</h1>

          </div>

        )}

      </div>

    </div>

  );

}

export default Prediction;