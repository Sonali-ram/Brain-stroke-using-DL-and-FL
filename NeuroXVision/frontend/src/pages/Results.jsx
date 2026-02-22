import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Brain, Download, Eye, RotateCcw, AlertTriangle, FileText, Zap } from 'lucide-react';
import ConfidenceBar from '../components/ConfidenceBar';
import HeatmapOverlay from '../components/HeatmapOverlay';
import ConfusionMatrix from '../components/ConfusionMatrix';

const Results = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [resultData, setResultData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [generatingPDF, setGeneratingPDF] = useState(false);
  const [pdfUrl, setPdfUrl] = useState(null);

  useEffect(() => {
    // In a real implementation, this would come from the backend API
    // For now, we'll use mock data or data passed from the upload page
    const mockData = location.state || {
      fileName: 'brain_scan_001.jpg',
      predictedClass: 'Ischemic',
      confidence: 0.92,
      classProbabilities: {
        'Haemorrhagic': 0.05,
        'Ischemic': 0.92,
        'Normal': 0.03
      }
    };

    // Simulate loading time
    setTimeout(() => {
      setResultData(mockData);
      setLoading(false);
    }, 1500);
  }, [location.state]);

  const getColorClass = (strokeType) => {
    switch (strokeType) {
      case 'Normal':
        return 'text-green-400';
      case 'Ischemic':
        return 'text-orange-400';
      case 'Haemorrhagic':
        return 'text-red-400';
      default:
        return 'text-white';
    }
  };

  const getBgColorClass = (strokeType) => {
    switch (strokeType) {
      case 'Normal':
        return 'bg-green-400/10 border-green-400/30';
      case 'Ischemic':
        return 'bg-orange-400/10 border-orange-400/30';
      case 'Haemorrhagic':
        return 'bg-red-400/10 border-red-400/30';
      default:
        return 'bg-gray-400/10 border-gray-400/30';
    }
  };

  const getSeverityLevel = (confidence) => {
    if (confidence >= 0.8) return 'High';
    if (confidence >= 0.6) return 'Medium';
    return 'Low';
  };

  const handleGeneratePDF = async (viewOnly = false) => {
    if (!resultData) return;
    
    setGeneratingPDF(true);
    
    try {
      // Prepare form data for PDF generation
      const formData = new FormData();
      formData.append('patient_id', 'PX123456'); // In a real app, this would come from user input
      formData.append('patient_name', 'John Doe'); // In a real app, this would come from user input
      formData.append('scan_type', 'MRI'); // In a real app, this would come from user input
      formData.append('hospital', 'NeuroXVision Medical Center'); // In a real app, this would come from user input
      formData.append('prediction_result', resultData.predictedClass);
      formData.append('confidence_hemorrhagic', (resultData.classProbabilities['Haemorrhagic'] * 100).toFixed(2));
      formData.append('confidence_ischemic', (resultData.classProbabilities['Ischemic'] * 100).toFixed(2));
      formData.append('confidence_normal', (resultData.classProbabilities['Normal'] * 100).toFixed(2));
      
      // Call the backend PDF generation endpoint
      const response = await fetch('http://localhost:8002/generate-pdf', {
        method: 'POST',
        body: formData
      });
      
      if (!response.ok) {
        throw new Error(`Failed to generate PDF: ${response.statusText}`);
      }
      
      // Get the blob from the response
      const blob = await response.blob();
      
      // Create URL for the PDF
      const url = window.URL.createObjectURL(blob);
      
      if (viewOnly) {
        // Set the PDF URL to view in browser
        setPdfUrl(url);
      } else {
        // Create a download link with a more descriptive filename
        const timestamp = new Date().toISOString().slice(0, 19).replace(/:/g, '-');
        const filename = `NeuroXVision_Diagnostic_Report_${resultData.predictedClass}_${timestamp}.pdf`;
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        
        // Show success message
        alert(`Report downloaded successfully as ${filename}`);
        
        // Clean up
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
      }
      
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Failed to generate PDF report. Please try again.');
    } finally {
      setGeneratingPDF(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white flex justify-center items-center">
        <div className="text-center">
          <Brain className="animate-spin mx-auto mb-4 text-cyan-400" size={48} />
          <p className="text-xl">Analyzing your scan with AI...</p>
          <p className="text-gray-400 mt-2">This usually takes 1-2 seconds</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white">
      {/* Header */}
      <div className="bg-gray-900/50 backdrop-blur-lg border-b border-gray-800">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold">
              <span className="text-cyan-400">Neuro</span>
              <span className="text-purple-400">XVision</span>
              <span className="text-gray-400 ml-2">| Results</span>
            </h1>
            <button
              onClick={() => navigate('/upload')}
              className="px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 text-white font-medium transition-all duration-300 flex items-center"
            >
              <RotateCcw className="mr-2" size={18} />
              New Scan
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {resultData && (
            <>
              {/* PDF Viewer Modal */}
              {pdfUrl && (
                <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4">
                  <div className="bg-gray-800 rounded-2xl w-full max-w-6xl max-h-[90vh] flex flex-col border border-gray-700">
                    <div className="flex justify-between items-center p-6 border-b border-gray-700">
                      <h3 className="text-2xl font-bold">NeuroXVision Diagnostic Report</h3>
                      <button 
                        onClick={() => {
                          setPdfUrl(null);
                          // Clean up the URL object
                          if (pdfUrl) {
                            window.URL.revokeObjectURL(pdfUrl);
                          }
                        }}
                        className="text-gray-400 hover:text-white"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                    <div className="flex-1 overflow-hidden">
                      <iframe 
                        src={pdfUrl} 
                        className="w-full h-full min-h-[70vh]"
                        title="NeuroXVision Diagnostic Report"
                      />
                    </div>
                    <div className="p-6 border-t border-gray-700 flex justify-end gap-3">
                      <button 
                        onClick={() => {
                          const a = document.createElement('a');
                          a.href = pdfUrl;
                          a.download = `NeuroXVision_Report_${Date.now()}.pdf`;
                          document.body.appendChild(a);
                          a.click();
                          document.body.removeChild(a);
                        }}
                        className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-bold flex items-center hover:shadow-[0_0_20px_rgba(0,246,255,0.3)] transition-all duration-300"
                      >
                        <Download className="mr-2" size={20} />
                        Download PDF
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Main Result Card */}
              <div className="bg-gray-800/30 backdrop-blur-lg rounded-3xl p-8 mb-8 border border-gray-700">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 pb-8 border-b border-gray-700">
                  <div>
                    <h2 className="text-3xl font-bold mb-2">Detection Results</h2>
                    <p className="text-gray-400">AI analysis completed successfully</p>
                  </div>
                  <div className={`mt-4 md:mt-0 px-6 py-3 rounded-2xl border ${getBgColorClass(resultData.predictedClass)}`}>
                    <span className={`text-2xl font-bold ${getColorClass(resultData.predictedClass)}`}>
                      {resultData.predictedClass}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-2xl font-bold mb-6 text-cyan-400">Confidence Analysis</h3>
                    
                    <div className="mb-8">
                      <div className="flex justify-between mb-3">
                        <span className="text-lg">Overall Confidence</span>
                        <span className="text-xl font-bold">{(resultData.confidence * 100).toFixed(1)}%</span>
                      </div>
                      <ConfidenceBar 
                        confidence={resultData.confidence} 
                        colorClass={getColorClass(resultData.predictedClass)} 
                      />
                      <div className="mt-3 text-gray-400">
                        Severity Level: <span className="font-bold">{getSeverityLevel(resultData.confidence)}</span>
                      </div>
                    </div>

                    <h4 className="text-xl font-bold mb-4">Probability Distribution</h4>
                    <div className="space-y-5">
                      {Object.entries(resultData.classProbabilities).map(([className, probability]) => (
                        <div key={className}>
                          <div className="flex justify-between mb-2">
                            <span className={className === resultData.predictedClass ? `font-bold ${getColorClass(className)}` : 'text-gray-300'}>
                              {className}
                            </span>
                            <span className={className === resultData.predictedClass ? `font-bold ${getColorClass(className)}` : 'text-gray-300'}>
                              {(probability * 100).toFixed(1)}%
                            </span>
                          </div>
                          <div className="w-full bg-gray-700 rounded-full h-3">
                            <div
                              className={`h-3 rounded-full ${className === resultData.predictedClass ? getColorClass(className).replace('text-', 'bg-') : 'bg-gray-500'}`}
                              style={{ width: `${probability * 100}%` }}
                            ></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold mb-6 text-purple-400">Visualization</h3>
                    <div className="bg-gray-900/50 rounded-2xl p-5 border border-gray-700 mb-8">
                      <HeatmapOverlay 
                        imageUrl="/placeholder-brain-scan.svg"
                        heatmapData={{
                          intensity: resultData.confidence,
                          color: resultData.predictedClass === 'Haemorrhagic' ? 'red' : 
                                 resultData.predictedClass === 'Ischemic' ? 'orange' : 'green'
                        }} 
                      />
                    </div>

                    <h4 className="text-xl font-bold mb-4">Model Performance</h4>
                    <div className="bg-gray-900/50 rounded-2xl p-5 border border-gray-700">
                      <ConfusionMatrix />
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4 justify-center">
                <button 
                  onClick={() => handleGeneratePDF(false)}
                  disabled={generatingPDF}
                  className={`px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 flex items-center ${
                    generatingPDF 
                      ? 'bg-gray-700 text-gray-400 cursor-not-allowed' 
                      : 'bg-gradient-to-r from-cyan-500 to-purple-500 text-white shadow-lg hover:shadow-[0_0_30px_rgba(0,246,255,0.4)] transform hover:scale-[1.02]'
                  }`}
                >
                  {generatingPDF ? (
                    <>
                      <Zap className="animate-spin mr-3" size={20} />
                      Generating PDF...
                    </>
                  ) : (
                    <>
                      <FileText className="mr-3" size={20} />
                      Download Report
                    </>
                  )}
                </button>
                
                <button 
                  onClick={() => handleGeneratePDF(true)}
                  disabled={generatingPDF}
                  className={`px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 flex items-center ${
                    generatingPDF 
                      ? 'bg-gray-700 text-gray-400 cursor-not-allowed' 
                      : 'bg-gray-700 hover:bg-gray-600 text-white'
                  }`}
                >
                  {generatingPDF ? (
                    <>
                      <Zap className="animate-spin mr-3" size={20} />
                      Generating PDF...
                    </>
                  ) : (
                    <>
                      <Eye className="mr-3" size={20} />
                      View Report
                    </>
                  )}
                </button>
                
                <button 
                  onClick={() => navigate('/upload')}
                  className="px-8 py-4 rounded-2xl font-bold text-lg bg-gray-700 hover:bg-gray-600 text-white transition-all duration-300 flex items-center"
                >
                  <RotateCcw className="mr-3" size={20} />
                  New Scan
                </button>
              </div>

              {/* Important Notice */}
              <div className="mt-10 p-6 bg-yellow-900/20 border border-yellow-700 rounded-2xl max-w-4xl mx-auto">
                <div className="flex items-start">
                  <AlertTriangle className="text-yellow-500 mr-4 mt-1 flex-shrink-0" size={24} />
                  <div>
                    <h4 className="font-bold text-yellow-500 text-lg mb-2">Important Notice</h4>
                    <p className="text-yellow-200">
                      This is an AI-assisted diagnosis. Always consult with a qualified medical professional 
                      for final diagnosis and treatment decisions. The results should not be used as the sole 
                      basis for medical decisions.
                    </p>
                  </div>
                </div>
              </div>
            </>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Results;