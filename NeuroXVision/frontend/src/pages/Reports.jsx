import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, FileText, Shield, Zap, CheckCircle } from 'lucide-react';

const Reports = () => {
  const [downloading, setDownloading] = useState(false);
  const [reportStatus, setReportStatus] = useState('ready'); // ready, generating, downloaded

  const handleDownloadPDF = async () => {
    setDownloading(true);
    setReportStatus('generating');
    
    try {
      // Prepare form data for PDF generation (sample data)
      const formData = new FormData();
      formData.append('patient_id', 'PX123456');
      formData.append('patient_name', 'John Doe');
      formData.append('scan_type', 'MRI');
      formData.append('hospital', 'NeuroXVision Medical Center');
      formData.append('prediction_result', 'Ischemic');
      formData.append('confidence_hemorrhagic', '15.20');
      formData.append('confidence_ischemic', '78.50');
      formData.append('confidence_normal', '6.30');
      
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
      
      // Create a download link with a descriptive filename
      const timestamp = new Date().toISOString().slice(0, 19).replace(/:/g, '-');
      const filename = `NeuroXVision_Diagnostic_Report_Ischemic_${timestamp}.pdf`;
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      
      // Show success message
      setReportStatus('downloaded');
      setTimeout(() => setReportStatus('ready'), 3000);
      
      // Clean up
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
      
    } catch (err) {
      console.error("PDF download failed:", err);
      alert("Failed to generate report. Please try again.");
      setReportStatus('ready');
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white">
      {/* Header */}
      <div className="bg-gray-900/50 backdrop-blur-lg border-b border-gray-800">
        <div className="container mx-auto px-6 py-4">
          <h1 className="text-3xl font-bold">
            <span className="text-cyan-400">Neuro</span>
            <span className="text-purple-400">XVision</span>
            <span className="text-gray-400 ml-2">| Reports</span>
          </h1>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Diagnostic Reports
            </h1>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              Generate professional, HIPAA-compliant diagnostic reports with AI-powered insights
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-gray-800/30 backdrop-blur-lg rounded-3xl p-8 border border-gray-700 shadow-2xl">
              <div className="text-center mb-10">
                <div className="inline-flex items-center justify-center p-4 rounded-2xl bg-gray-700/50 mb-6">
                  <FileText className="text-cyan-400" size={48} />
                </div>
                <h2 className="text-3xl font-bold mb-3">Generate Diagnostic PDF</h2>
                <p className="text-gray-400 max-w-xl mx-auto">
                  Export your analysis as a comprehensive, federated AI diagnostic report with all findings and visualizations
                </p>
              </div>

              <div className="bg-gray-900/50 rounded-2xl p-6 mb-8">
                <h3 className="text-xl font-bold mb-4 text-cyan-400">Report Contents</h3>
                <ul className="space-y-3">
                  <li className="flex items-center">
                    <div className="w-2 h-2 rounded-full bg-cyan-400 mr-3"></div>
                    <span>Patient information and scan details</span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 rounded-full bg-purple-400 mr-3"></div>
                    <span>AI prediction results with confidence scores</span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 rounded-full bg-pink-400 mr-3"></div>
                    <span>Visual heatmap analysis</span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 rounded-full bg-blue-400 mr-3"></div>
                    <span>Biomarker interpretation</span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 rounded-full bg-green-400 mr-3"></div>
                    <span>Model performance metrics</span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 rounded-full bg-yellow-400 mr-3"></div>
                    <span>Compliance and security information</span>
                  </li>
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <button
                  onClick={handleDownloadPDF}
                  disabled={downloading}
                  className={`px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 flex items-center justify-center ${
                    downloading
                      ? 'bg-gray-700 text-gray-400 cursor-not-allowed'
                      : 'bg-gradient-to-r from-cyan-500 to-purple-500 text-white shadow-lg hover:shadow-[0_0_30px_rgba(0,246,255,0.4)] transform hover:scale-[1.02]'
                  }`}
                >
                  {downloading ? (
                    <>
                      <Zap className="animate-spin mr-3" />
                      Generating Report...
                    </>
                  ) : (
                    <>
                      <Download className="mr-3" />
                      Generate PDF Report
                    </>
                  )}
                </button>
                
                <button className="px-8 py-4 rounded-2xl font-bold text-lg bg-gray-700 hover:bg-gray-600 text-white transition-all duration-300 flex items-center">
                  <Shield className="mr-3" />
                  View Security Info
                </button>
              </div>

              {reportStatus === 'downloaded' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 p-4 bg-green-900/30 border border-green-700 rounded-xl text-center flex items-center justify-center"
                >
                  <CheckCircle className="text-green-400 mr-2" />
                  <p className="text-green-400 font-medium">
                    ✅ Report downloaded successfully!
                  </p>
                </motion.div>
              )}
              
              {reportStatus === 'generating' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 p-4 bg-cyan-900/30 border border-cyan-700 rounded-xl text-center flex items-center justify-center"
                >
                  <Zap className="animate-spin text-cyan-400 mr-2" />
                  <p className="text-cyan-400 font-medium">
                    Generating your report... This may take a few seconds.
                  </p>
                </motion.div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
              <div className="bg-gray-800/30 backdrop-blur-lg rounded-2xl p-6 border border-gray-700">
                <h3 className="text-xl font-bold mb-3 text-purple-400">HIPAA Compliant</h3>
                <p className="text-gray-400">
                  All reports are generated locally with no patient data leaving your facility, ensuring full HIPAA compliance.
                </p>
              </div>
              
              <div className="bg-gray-800/30 backdrop-blur-lg rounded-2xl p-6 border border-gray-700">
                <h3 className="text-xl font-bold mb-3 text-pink-400">Federated AI</h3>
                <p className="text-gray-400">
                  Reports include performance metrics from our federated learning model, trained across multiple hospitals.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Reports;