import React, { useState } from "react";
import axios from "axios";
import { BASE_URL } from "../../../config";
import DcotorsDropDown from "../../DoctorDropDown/DoctorDropDown";
import PredictionResult from "./PredictionResult";

const BreastCancerPredictor = () => {
  const [inputData, setInputData] = useState({
    radius_mean: "",
    texture_mean: "",
    perimeter_mean: "",
    area_mean: "",
    smoothness_mean: "",
    compactness_mean: "",
    concavity_mean: "",
    concave_points_mean: "",
    symmetry_mean: "",
    radius_se: "",
    perimeter_se: "",
    area_se: "",
    compactness_se: "",
    concavity_se: "",
    concave_points_se: "",
    fractal_dimension_se: "",
    radius_worst: "",
    texture_worst: "",
    perimeter_worst: "",
    area_worst: "",
    smoothness_worst: "",
    compactness_worst: "",
    concavity_worst: "",
    concave_points_worst: "",
    symmetry_worst: "",
    fractal_dimension_worst: "",
  });
  const [prediction, setPrediction] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [formError, setFormError] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setInputData({ ...inputData, [name]: value });
    setFormError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const isFormFilled = Object.values(inputData).every((v) => v.trim() !== "");
    if (!isFormFilled) {
      setFormError("Please fill out all fields.");
      return;
    }
    setIsLoading(true);
    setFormError("");
    try {
      const response = await axios.post(`${BASE_URL}/breast-cancer`, { data: inputData });
      setPrediction(response.data.data);
    } catch (error) {
      setFormError("Prediction failed. Please try again.");
      console.error("Error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const isUnhealthy = prediction?.prediction?.toLowerCase().includes("malignant");

  return (
    <div className="m-5 row mb-32">
      <div className="col-md-2"></div>
      <div className="col-md-8">
        <h1 className="text-center text-3xl font-bold mb-8">Breast Cancer Disease Predictor</h1>
        <div className="card border border-black rounded-lg p-8">
          <form className="form-horizontal" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {Object.entries(inputData).map(([name, value]) => (
                <div key={name} className="col-span-1">
                  <input
                    className="border border-black p-2 w-full"
                    type="text"
                    name={name}
                    placeholder={name}
                    value={value}
                    onChange={handleInputChange}
                  />
                </div>
              ))}
            </div>
            {formError && <div className="text-red-500 mt-4">{formError}</div>}
            <button
              type="submit"
              disabled={isLoading}
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full w-full mt-3"
            >
              {isLoading ? "Analyzing..." : "Predict"}
            </button>
          </form>

          {prediction && <PredictionResult data={prediction} />}
        </div>
      </div>

      <DcotorsDropDown
        testName="Breast Cancer Predictor"
        testResult={isUnhealthy ? "Unhealthy" : "Healthy"}
      />
    </div>
  );
};

export default BreastCancerPredictor;
