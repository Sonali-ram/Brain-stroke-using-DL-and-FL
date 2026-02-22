import React from 'react';
import { motion } from 'framer-motion';

const Performance = () => {
  // Performance metrics data
  const metrics = [
    { label: "Accuracy", value: "93.18%", color: "text-cyan-400" },
    { label: "Precision", value: "92.5%", color: "text-purple-400" },
    { label: "Recall", value: "91.8%", color: "text-pink-400" },
    { label: "F1-Score", value: "92.1%", color: "text-blue-400" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white">
      {/* Header */}
      <div className="bg-gray-900/50 backdrop-blur-lg border-b border-gray-800">
        <div className="container mx-auto px-6 py-4">
          <h1 className="text-3xl font-bold">
            <span className="text-cyan-400">Neuro</span>
            <span className="text-purple-400">XVision</span>
            <span className="text-gray-400 ml-2">| Performance</span>
          </h1>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12">
        {/* Page Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Model Performance Metrics
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Comprehensive evaluation of our federated learning model's accuracy and reliability in stroke detection
          </p>
        </motion.div>

        {/* Stat Cards */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {metrics.map((metric, index) => (
            <div 
              key={metric.label}
              className="bg-gray-800/30 backdrop-blur-lg rounded-2xl p-6 border border-gray-700 hover:border-cyan-500/30 transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,246,255,0.1)]"
            >
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-gray-400 text-sm uppercase tracking-wider">{metric.label}</p>
                  <p className={`text-3xl font-bold mt-2 ${metric.color}`}>{metric.value}</p>
                </div>
                <div className="p-3 rounded-xl bg-gray-700/50">
                  <div className="w-3 h-3 rounded-full bg-cyan-400 animate-pulse"></div>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-700">
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${metric.color.replace('text-', 'bg-')}`}
                    style={{ width: metric.value }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Performance Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="bg-gray-800/30 backdrop-blur-lg rounded-2xl border border-gray-700 overflow-hidden hover:border-purple-500/30 transition-all duration-300 hover:shadow-[0_0_30px_rgba(157,0,255,0.1)]"
        >
          <div className="p-6 border-b border-gray-700">
            <h3 className="text-2xl font-bold text-cyan-400">Performance Visualization</h3>
            <p className="text-gray-400 mt-1">Detailed metrics and performance indicators</p>
          </div>
          <div className="p-4 md:p-8">
            <img
              src="/assets/performance-banner.jpg"
              alt="Model Performance Metrics"
              className="w-full h-auto rounded-xl shadow-lg"
            />
          </div>
        </motion.div>

        {/* Additional Metrics */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-12"
        >
          <div className="bg-gray-800/30 backdrop-blur-lg rounded-2xl p-6 border border-gray-700">
            <h3 className="text-xl font-bold mb-4 text-purple-400">Class-wise Performance</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center pb-2 border-b border-gray-700">
                <span className="text-gray-300">Haemorrhagic</span>
                <span className="font-bold text-red-400">94.2%</span>
              </div>
              <div className="flex justify-between items-center pb-2 border-b border-gray-700">
                <span className="text-gray-300">Ischemic</span>
                <span className="font-bold text-orange-400">91.5%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Normal</span>
                <span className="font-bold text-green-400">93.8%</span>
              </div>
            </div>
          </div>
          
          <div className="bg-gray-800/30 backdrop-blur-lg rounded-2xl p-6 border border-gray-700">
            <h3 className="text-xl font-bold mb-4 text-pink-400">Training Insights</h3>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start">
                <div className="w-2 h-2 rounded-full bg-cyan-400 mt-2 mr-3"></div>
                <span>Converged in 15 epochs with 100% accuracy</span>
              </li>
              <li className="flex items-start">
                <div className="w-2 h-2 rounded-full bg-purple-400 mt-2 mr-3"></div>
                <span>Federated learning improved accuracy by 4.12%</span>
              </li>
              <li className="flex items-start">
                <div className="w-2 h-2 rounded-full bg-pink-400 mt-2 mr-3"></div>
                <span>Avg. inference time: 1.8 seconds</span>
              </li>
            </ul>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Performance;