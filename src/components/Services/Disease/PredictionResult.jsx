import React from "react";

/**
 * Renders the structured JSON response from the OpenAI prediction API.
 * Handles both disease-specific responses (prediction/riskLevel) and
 * symptom-checker responses (possibleConditions/description).
 */
const PredictionResult = ({ data }) => {
  if (!data) return null;

  const isHighRisk =
    data.riskLevel === "High" ||
    data.prediction?.toLowerCase().includes("malignant") ||
    data.prediction?.toLowerCase().includes("detected") ||
    data.prediction?.toLowerCase().includes("diabetic") ||
    data.prediction?.toLowerCase().includes("chronic kidney") ||
    data.severity === "Severe" ||
    data.severity === "Critical";

  const badgeColor = isHighRisk
    ? "bg-red-100 text-red-800 border-red-300"
    : "bg-green-100 text-green-800 border-green-300";

  const renderList = (items, emptyText = "None provided") => {
    if (!items || (Array.isArray(items) && items.length === 0)) {
      return <p className="text-gray-500 text-sm">{emptyText}</p>;
    }
    if (typeof items === "string") {
      return <p className="text-gray-700 text-sm">{items}</p>;
    }
    return (
      <ul className="list-disc list-inside space-y-1">
        {items.map((item, i) => (
          <li key={i} className="text-gray-700 text-sm">
            {item}
          </li>
        ))}
      </ul>
    );
  };

  return (
    <div className="mt-6 rounded-xl border border-gray-200 shadow-md overflow-hidden">
      {/* Header badge */}
      <div className={`p-4 border-b ${badgeColor} flex flex-wrap items-center gap-3`}>
        <span className="font-bold text-lg">
          {data.prediction || (data.possibleConditions?.length > 0 ? data.possibleConditions[0] : "Assessment Complete")}
        </span>
        {data.riskLevel && (
          <span className="text-sm font-medium px-2 py-0.5 rounded-full border">
            Risk: {data.riskLevel}
          </span>
        )}
        {data.confidence && (
          <span className="text-sm font-medium px-2 py-0.5 rounded-full border">
            Confidence: {data.confidence}
          </span>
        )}
        {data.severity && (
          <span className="text-sm font-medium px-2 py-0.5 rounded-full border">
            Severity: {data.severity}
          </span>
        )}
      </div>

      <div className="p-5 space-y-5 bg-white">
        {/* Possible conditions (symptom checker) */}
        {data.possibleConditions?.length > 0 && (
          <Section title="Possible Conditions">
            <div className="flex flex-wrap gap-2">
              {data.possibleConditions.map((c, i) => (
                <span key={i} className="bg-blue-50 text-blue-700 border border-blue-200 px-3 py-1 rounded-full text-sm">
                  {c}
                </span>
              ))}
            </div>
          </Section>
        )}

        {/* Description */}
        {data.description && (
          <Section title="Description">
            <p className="text-gray-700 text-sm leading-relaxed">{data.description}</p>
          </Section>
        )}

        {/* Key risk factors */}
        {data.keyRiskFactors?.length > 0 && (
          <Section title="Key Risk Factors">{renderList(data.keyRiskFactors)}</Section>
        )}

        {/* Precautions */}
        {(data.precautions?.length > 0) && (
          <Section title="Precautions">{renderList(data.precautions)}</Section>
        )}

        {/* Diet */}
        {(data.recommendedDiet?.length > 0) && (
          <Section title="Recommended Diet">{renderList(data.recommendedDiet)}</Section>
        )}

        {/* Exercises */}
        {(data.recommendedExercises?.length > 0) && (
          <Section title="Recommended Exercises">{renderList(data.recommendedExercises)}</Section>
        )}

        {/* Medications */}
        {(data.recommendedMedications?.length > 0) && (
          <Section title="Recommended Medications">{renderList(data.recommendedMedications)}</Section>
        )}

        {/* Doctor specialist */}
        {data.doctorSpecialist && (
          <Section title="Recommended Specialist">
            <p className="text-gray-700 text-sm font-medium">{data.doctorSpecialist}</p>
          </Section>
        )}

        {/* When to seek attention */}
        {data.whenToSeekMedicalAttention && (
          <Section title="When to Seek Medical Attention">
            <p className="text-gray-700 text-sm">{data.whenToSeekMedicalAttention}</p>
          </Section>
        )}

        {/* Disclaimer */}
        {data.disclaimer && (
          <div className="rounded-lg bg-yellow-50 border border-yellow-200 p-3">
            <p className="text-yellow-800 text-xs">{data.disclaimer}</p>
          </div>
        )}
      </div>
    </div>
  );
};

const Section = ({ title, children }) => (
  <div>
    <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">{title}</h4>
    {children}
  </div>
);

export default PredictionResult;
