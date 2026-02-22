import React from 'react';

const ConfidenceBar = ({ confidence, colorClass }) => {
  // Determine the bar color based on confidence level
  const getBarColor = () => {
    if (confidence >= 0.8) return 'bg-stroke-hemorrhagic';
    if (confidence >= 0.6) return 'bg-stroke-ischemic';
    return 'bg-stroke-normal';
  };

  return (
    <div className="w-full bg-gray-700 rounded-full h-4">
      <div
        className={`h-4 rounded-full ${colorClass || getBarColor()} transition-all duration-1000 ease-out`}
        style={{ width: `${confidence * 100}%` }}
      ></div>
    </div>
  );
};

export default ConfidenceBar;