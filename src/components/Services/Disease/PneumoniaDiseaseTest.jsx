import React, { useState } from "react";
import axios from "axios";
import { BASE_URL } from "../../../config";
import DcotorsDropDown from "../../DoctorDropDown/DoctorDropDown";
import PredictionResult from "./PredictionResult";

const PneumoniaDiseaseTest = () => {
  const [inputData, setInputData] = useState({
    symptoms: "",
    "Age": "",
    "Cough (Yes/No)": "",
    "Cough with Mucus (Yes/No)": "",
    "Fever (Yes/No)": "",
    "Chest Pain (Yes/No)": "",
    "Shortness of Breath (Yes/No)": "",
    "Fatigue (Yes/No)": "",
    "Nausea or Vomiting (Yes/No)": "",
    "Duration of Symptoms (days)": "",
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
    if (!inputData.symptoms.trim()) {
      setFormError("Please describe the patient's symptoms.");
      return;
    }
    setIsLoading(true);
    setFormError("");
    try {
      const response = await axios.post(`${BASE_URL}/predict-pneumonia`, { data: inputData });
      setPrediction(response.data.data);
    } catch (error) {
      setFormError("Prediction failed. Please try again.");
      console.error("Error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const isUnhealthy = prediction?.prediction?.toLowerCase().includes("detected") ||
    prediction?.riskLevel === "High";

  return (
    <div className="m-5 flex flex-col justify-center items-center w-full">
      <div className="w-full md:w-2/3">
        <div className="bg-white shadow-lg shadow-gray-500 rounded px-8 pt-6 pb-8 mb-4">
          <h1 className="text-center font-bold text-3xl mb-5">Pneumonia Predictor</h1>
          <p className="text-center text-gray-500 mb-6 text-sm">
            Powered by OpenAI GPT-4o-mini — describe symptoms and clinical indicators below.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.entries(inputData).map(([name, value]) => (
                <div key={name} className="col-span-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">{name}</label>
                  <input
                    className="border border-gray-300 rounded p-2 w-full focus:border-indigo-500 focus:ring-indigo-500"
                    type="text"
                    name={name}
                    placeholder={name === "symptoms" ? "e.g. cough, fever, chest pain, shortness of breath" : name}
                    value={value}
                    onChange={handleInputChange}
                  />
                </div>
              ))}
            </div>

            {formError && <div className="text-red-500 mt-4">{formError}</div>}

            <div className="text-center mt-6">
              <button
                type="submit"
                disabled={isLoading}
                className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-8 rounded focus:outline-none focus:shadow-outline"
              >
                {isLoading ? "Analyzing..." : "Predict"}
              </button>
            </div>
          </form>
        </div>

        {prediction && <PredictionResult data={prediction} />}
      </div>

      <DcotorsDropDown
        testName="Pneumonia Disease Predictor"
        testResult={isUnhealthy ? "Unhealthy" : "Healthy"}
      />
    </div>
  );
};

export default PneumoniaDiseaseTest;
