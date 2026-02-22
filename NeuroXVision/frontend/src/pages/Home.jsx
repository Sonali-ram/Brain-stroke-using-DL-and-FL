import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Brain, Upload, BarChart, FileText, Shield, Zap } from 'lucide-react';

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white">
      {/* Hero Section */}
      <section className="py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              NeuroXVision
            </span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-10">
            AI-Powered Stroke Detection Platform using CNN and Federated Learning
          </p>
          <Link
            to="/upload"
            className="px-8 py-4 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-bold text-lg shadow-lg hover:shadow-[0_0_30px_rgba(0,246,255,0.4)] transition-all duration-300 inline-flex items-center transform hover:scale-105"
          >
            <Brain className="mr-2" />
            Detect Stroke
          </Link>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-16 container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12">Powerful Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <FeatureCard
            icon={<Upload size={40} />}
            title="Secure Upload"
            description="Drag and drop your MRI/CT scans with zero data exposure"
            color="cyan"
          />
          <FeatureCard
            icon={<Brain size={40} />}
            title="AI Powered"
            description="Advanced CNN with 93.18% accuracy in stroke detection"
            color="purple"
          />
          <FeatureCard
            icon={<BarChart size={40} />}
            title="Performance Analytics"
            description="Real-time model performance metrics and insights"
            color="pink"
          />
          <FeatureCard
            icon={<FileText size={40} />}
            title="Professional Reports"
            description="Generate HIPAA-compliant diagnostic PDF reports"
            color="blue"
          />
          <FeatureCard
            icon={<Shield size={40} />}
            title="Federated Learning"
            description="Privacy-preserving AI trained across multiple hospitals"
            color="green"
          />
          <FeatureCard
            icon={<Zap size={40} />}
            title="Lightning Fast"
            description="Results in under 2 seconds with optimized processing"
            color="yellow"
          />
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-800/30 backdrop-blur-lg rounded-3xl mx-6 mb-16 border border-gray-700">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
          <StatCard number="93.18%" label="Model Accuracy" color="cyan" />
          <StatCard number="3" label="Stroke Types" color="purple" />
          <StatCard number="<2s" label="Avg. Processing" color="pink" />
          <StatCard number="100%" label="Data Privacy" color="green" />
        </div>
      </section>
    </div>
  );
};

const FeatureCard = ({ icon, title, description, color }) => {
  const colorClasses = {
    cyan: 'text-cyan-400',
    purple: 'text-purple-400',
    pink: 'text-pink-400',
    blue: 'text-blue-400',
    green: 'text-green-400',
    yellow: 'text-yellow-400'
  };

  return (
    <motion.div
      className="bg-gray-800/30 backdrop-blur-lg p-8 rounded-2xl border border-gray-700 hover:border-cyan-500/30 transition-all duration-300"
      whileHover={{ y: -10 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className={`mb-4 ${colorClasses[color]}`}>{icon}</div>
      <h3 className="text-2xl font-bold mb-2">{title}</h3>
      <p className="text-gray-300">{description}</p>
    </motion.div>
  );
};

const StatCard = ({ number, label, color }) => {
  const colorClasses = {
    cyan: 'text-cyan-400',
    purple: 'text-purple-400',
    pink: 'text-pink-400',
    green: 'text-green-400'
  };

  return (
    <div>
      <div className={`text-4xl font-bold mb-2 ${colorClasses[color]}`}>{number}</div>
      <div className="text-xl text-gray-300">{label}</div>
    </div>
  );
};

export default Home;