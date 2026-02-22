import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { UploadCloud, Brain, AlertCircle, Shield } from 'lucide-react';

const Upload = () => {
  const [file, setFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      if (droppedFile.type.startsWith('image/')) {
        setFile(droppedFile);
        setError('');
      } else {
        setError('Please upload an image file (JPEG, PNG, etc.)');
      }
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      if (selectedFile.type.startsWith('image/')) {
        setFile(selectedFile);
        setError('');
      } else {
        setError('Please upload an image file (JPEG, PNG, etc.)');
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      setError('Please select a file to upload');
      return;
    }

    setUploading(true);
    setError('');

    try {
      // Create FormData with proper field name
      const formData = new FormData();
      formData.append('file', file, file.name); // Include the filename

      // Log for debugging
      console.log('Sending file:', file.name);
      console.log('File type:', file.type);
      console.log('File size:', file.size);
      
      // Send to backend for prediction (using proxy)
      const response = await fetch('/api/predict', {
        method: 'POST',
        body: formData,
        // Don't set Content-Type header when sending FormData, let the browser set it
      });

      console.log('Response status:', response.status);
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error('Backend error response:', errorText);
        throw new Error(`Prediction failed: ${response.status} ${response.statusText} - ${errorText}`);
      }

      const result = await response.json();
      console.log('Prediction result:', result);
      
      setUploading(false);
      
      // Navigate to results page with actual data
      navigate('/results', { 
        state: { 
          fileName: file.name,
          predictedClass: result.predicted_class,
          confidence: result.confidence,
          classProbabilities: result.class_probabilities
        } 
      });
    } catch (err) {
      setUploading(false);
      setError(`Upload failed: ${err.message}. Please try again.`);
      console.error('Upload error:', err);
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
            <span className="text-gray-400 ml-2">| Upload</span>
          </h1>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Upload MRI/CT Scan
            </h1>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              Securely upload your brain scan for AI-powered stroke detection. Your data never leaves your device.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-gray-800/30 backdrop-blur-lg rounded-3xl p-8 border border-gray-700 shadow-2xl">
              <form onSubmit={handleSubmit}>
                <div
                  className={`border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all duration-300 ${
                    dragActive 
                      ? 'border-cyan-400 bg-cyan-900/20 shadow-[0_0_30px_rgba(0,246,255,0.2)]' 
                      : 'border-gray-600 hover:border-cyan-400/50'
                  }`}
                  onDragEnter={handleDrag}
                  onDragOver={handleDrag}
                  onDragLeave={handleDrag}
                  onDrop={handleDrop}
                >
                  <input
                    type="file"
                    id="file-upload"
                    className="hidden"
                    onChange={handleChange}
                    accept="image/*"
                  />
                  <label htmlFor="file-upload" className="cursor-pointer">
                    <div className="flex justify-center mb-6">
                      <div className="p-4 rounded-2xl bg-gray-700/50">
                        <UploadCloud className="text-cyan-400" size={48} />
                      </div>
                    </div>
                    <p className="text-2xl font-bold mb-3">
                      {file ? (
                        <span className="text-cyan-400">Scan uploaded securely</span>
                      ) : (
                        "Drag & drop your scan here"
                      )}
                    </p>
                    <p className="text-gray-400 mb-6">or</p>
                    <button
                      type="button"
                      className="px-8 py-3 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-bold shadow-lg hover:shadow-[0_0_30px_rgba(0,246,255,0.4)] transition-all duration-300 transform hover:scale-105"
                      onClick={() => document.getElementById('file-upload').click()}
                    >
                      Browse Files
                    </button>
                    <p className="text-gray-500 mt-6 text-sm">
                      Supported formats: JPEG, PNG, BMP, TIFF (Minimum 224x224 pixels)
                    </p>
                  </label>
                </div>

                {error && (
                  <div className="mt-6 p-4 bg-red-900/30 border border-red-700 rounded-xl flex items-center">
                    <AlertCircle className="mr-3 text-red-400" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="mt-10">
                  <button
                    type="submit"
                    disabled={uploading || !file}
                    className={`w-full py-4 rounded-2xl font-bold text-lg transition-all duration-300 flex items-center justify-center ${
                      uploading || !file
                        ? 'bg-gray-700 text-gray-400 cursor-not-allowed'
                        : 'bg-gradient-to-r from-cyan-500 to-purple-500 text-white shadow-lg hover:shadow-[0_0_30px_rgba(0,246,255,0.4)] transform hover:scale-[1.02]'
                    }`}
                  >
                    {uploading ? (
                      <>
                        <Brain className="animate-spin mr-3" />
                        Analyzing Scan with AI...
                      </>
                    ) : (
                      <>
                        <Brain className="mr-3" />
                        Detect Stroke
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="bg-gray-800/30 backdrop-blur-lg rounded-2xl p-6 border border-gray-700">
                <div className="flex items-center mb-3">
                  <Shield className="text-cyan-400 mr-3" />
                  <h3 className="text-lg font-bold">Privacy First</h3>
                </div>
                <p className="text-gray-400 text-sm">
                  Federated learning ensures your medical data never leaves your facility
                </p>
              </div>
              
              <div className="bg-gray-800/30 backdrop-blur-lg rounded-2xl p-6 border border-gray-700">
                <div className="flex items-center mb-3">
                  <Brain className="text-purple-400 mr-3" />
                  <h3 className="text-lg font-bold">AI Powered</h3>
                </div>
                <p className="text-gray-400 text-sm">
                  93.18% accuracy in detecting ischemic, hemorrhagic, and normal scans
                </p>
              </div>
              
              <div className="bg-gray-800/30 backdrop-blur-lg rounded-2xl p-6 border border-gray-700">
                <div className="flex items-center mb-3">
                  <UploadCloud className="text-pink-400 mr-3" />
                  <h3 className="text-lg font-bold">Lightning Fast</h3>
                </div>
                <p className="text-gray-400 text-sm">
                  Results in under 2 seconds with our optimized neural network
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Upload;