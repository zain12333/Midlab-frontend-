import React, { useState } from "react";
import axios from "axios";
import { BASE_URL } from "../config";
import PredictionResult from "../components/Services/Disease/PredictionResult";

const Symptomchk = () => {
  const [symptoms, setSymptoms] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [result, setResult] = useState(null);

  const handlePrediction = async (e) => {
    e.preventDefault();
    if (!symptoms.trim()) {
      setErrorMessage("Please enter at least one symptom.");
      return;
    }
    setIsLoading(true);
    setErrorMessage("");
    setResult(null);

    try {
      const response = await axios.post(`${BASE_URL}/symptoms`, {
        data: symptoms,
      });
      setResult(response.data.data);
    } catch (error) {
      setErrorMessage("Failed to fetch prediction. Please try again later.");
      console.error("Symptom prediction error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="pb-16">
      <div className="px-4 mx-auto max-w-screen-md">
        <h2 className="heading text-center">Health Care Center</h2>
        <p className="text-center text-gray-500 text-sm mb-6">
          Powered by OpenAI GPT-4o-mini — enter your symptoms below for an AI-powered health assessment.
        </p>
      </div>

      <div
        className="container my-4 w-[70%] mt-4"
        style={{
          background: "#18263b2b",
          color: "black",
          borderRadius: "15px",
          padding: "20px",
        }}
      >
        <form onSubmit={handlePrediction}>
          <div className="form-group">
            <label
              htmlFor="symptoms"
              className="font-bold text-3xl mr-2"
              style={{ color: "black" }}
            >
              Select Symptoms:
            </label>
            <input
              type="text"
              className="p-3 rounded-2xl w-[60%] text-2xl font-semibold form-control"
              id="symptoms"
              name="symptoms"
              placeholder="e.g. fever, headache, vomiting, fatigue"
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
            />
          </div>
          <button
            type="submit"
            className="bg-primaryColor m-10 font-semibold text-2xl text-white p-2 w-[40%] align-middle ml-80 rounded-2xl"
            disabled={isLoading}
          >
            {isLoading ? "Analyzing..." : "Predict"}
          </button>
        </form>
      </div>

      {errorMessage && (
        <p className="text-center text-red-500 mt-4">{errorMessage}</p>
      )}

      {result && (
        <div className="container max-w-4xl mx-auto mt-6 px-4">
          <h2 className="text-center text-2xl font-bold mb-4">
            AI Health Assessment Results
          </h2>
          <PredictionResult data={result} />
        </div>
      )}
    </section>
  );
};

export default Symptomchk;
