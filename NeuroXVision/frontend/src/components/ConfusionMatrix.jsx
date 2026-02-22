import React from 'react';

const ConfusionMatrix = () => {
  // Sample confusion matrix data based on the project report
  const data = [
    [15, 1, 0],   // Haemorrhagic: TP=15, FN=1, FP=0
    [0, 21, 1],   // Ischemic: FP=0, TP=21, FN=1
    [6, 0, 20]    // Normal: FP=6, FN=0, TP=20
  ];
  
  const labels = ['Haemorrhagic', 'Ischemic', 'Normal'];

  return (
    <div className="bg-gray-800 rounded-xl p-6">
      <h3 className="text-xl font-bold mb-4 text-white">Confusion Matrix</h3>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-700">
          <thead>
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider"></th>
              {labels.map((label, index) => (
                <th key={index} className="px-4 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Predicted {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-700">
            {data.map((row, rowIndex) => (
              <tr key={rowIndex}>
                <td className="px-4 py-3 text-sm font-medium text-gray-300 whitespace-nowrap">
                  Actual {labels[rowIndex]}
                </td>
                {row.map((value, colIndex) => (
                  <td 
                    key={colIndex} 
                    className={`px-4 py-3 text-sm text-center ${
                      rowIndex === colIndex 
                        ? 'bg-green-900/30 text-green-400 font-bold' 
                        : 'text-gray-300'
                    }`}
                  >
                    {value}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-4 text-sm text-gray-400">
        <p>Rows represent actual classes, columns represent predicted classes.</p>
        <p className="mt-1">Green cells indicate correct predictions.</p>
      </div>
    </div>
  );
};

export default ConfusionMatrix;