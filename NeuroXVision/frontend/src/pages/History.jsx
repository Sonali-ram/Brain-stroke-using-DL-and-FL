import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, Calendar, Brain } from 'lucide-react';

const History = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all');

  // Mock data for scan history
  const scanHistory = [
    {
      id: 1,
      fileName: 'brain_scan_001.jpg',
      date: '2023-10-15',
      time: '14:30',
      result: 'Ischemic',
      confidence: 0.92,
      status: 'completed'
    },
    {
      id: 2,
      fileName: 'mri_patient_002.png',
      date: '2023-10-12',
      time: '09:15',
      result: 'Normal',
      confidence: 0.95,
      status: 'completed'
    },
    {
      id: 3,
      fileName: 'ct_scan_003.bmp',
      date: '2023-10-10',
      time: '16:45',
      result: 'Haemorrhagic',
      confidence: 0.87,
      status: 'completed'
    },
    {
      id: 4,
      fileName: 'neuro_img_004.tiff',
      date: '2023-10-08',
      time: '11:20',
      result: 'Ischemic',
      confidence: 0.78,
      status: 'completed'
    },
    {
      id: 5,
      fileName: 'brain_mri_005.jpg',
      date: '2023-10-05',
      time: '13:40',
      result: 'Normal',
      confidence: 0.91,
      status: 'completed'
    }
  ];

  const filteredHistory = scanHistory.filter(scan => {
    const matchesSearch = scan.fileName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter === 'all' || scan.result.toLowerCase() === filter;
    return matchesSearch && matchesFilter;
  });

  const getResultColor = (result) => {
    switch (result) {
      case 'Normal':
        return 'text-stroke-normal';
      case 'Ischemic':
        return 'text-stroke-ischemic';
      case 'Haemorrhagic':
        return 'text-stroke-hemorrhagic';
      default:
        return 'text-white';
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-4xl font-bold mb-8">Scan History</h1>

        {/* Search and Filter Bar */}
        <div className="bg-gray-900 rounded-2xl p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search by file name..."
                className="w-full pl-10 pr-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-neon-purple"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <select
                className="pl-10 pr-8 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-neon-purple appearance-none"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                <option value="all">All Results</option>
                <option value="normal">Normal</option>
                <option value="ischemic">Ischemic</option>
                <option value="haemorrhagic">Haemorrhagic</option>
              </select>
            </div>
          </div>
        </div>

        {/* History Table */}
        <div className="bg-gray-900 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-800">
                <tr>
                  <th className="py-4 px-6 text-left">File Name</th>
                  <th className="py-4 px-6 text-left">Date & Time</th>
                  <th className="py-4 px-6 text-left">Result</th>
                  <th className="py-4 px-6 text-left">Confidence</th>
                  <th className="py-4 px-6 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredHistory.map((scan) => (
                  <tr key={scan.id} className="border-t border-gray-800 hover:bg-gray-800/50 transition-colors">
                    <td className="py-4 px-6">
                      <div className="flex items-center">
                        <Brain className="mr-3 text-gray-400" size={20} />
                        <span>{scan.fileName}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center">
                        <Calendar className="mr-2 text-gray-400" size={16} />
                        <span>{scan.date} at {scan.time}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className={`font-bold ${getResultColor(scan.result)}`}>
                        {scan.result}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center">
                        <div className="w-24 bg-gray-700 rounded-full h-2 mr-2">
                          <div
                            className={`h-2 rounded-full ${
                              scan.result === 'Normal' ? 'bg-stroke-normal' :
                              scan.result === 'Ischemic' ? 'bg-stroke-ischemic' : 'bg-stroke-hemorrhagic'
                            }`}
                            style={{ width: `${scan.confidence * 100}%` }}
                          ></div>
                        </div>
                        <span>{(scan.confidence * 100).toFixed(1)}%</span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <button className="text-neon-purple hover:text-purple-400 font-medium">
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {filteredHistory.length === 0 && (
            <div className="text-center py-12">
              <Brain size={48} className="mx-auto mb-4 text-gray-600" />
              <p className="text-gray-400">No scan history found matching your criteria</p>
            </div>
          )}
        </div>

        {/* Stats Summary */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
          <StatCard 
            title="Total Scans" 
            value={scanHistory.length} 
            icon={<Brain size={24} />} 
          />
          <StatCard 
            title="Normal Scans" 
            value={scanHistory.filter(s => s.result === 'Normal').length} 
            icon={<div className="w-6 h-6 rounded-full bg-stroke-normal"></div>} 
          />
          <StatCard 
            title="Ischemic Scans" 
            value={scanHistory.filter(s => s.result === 'Ischemic').length} 
            icon={<div className="w-6 h-6 rounded-full bg-stroke-ischemic"></div>} 
          />
          <StatCard 
            title="Haemorrhagic Scans" 
            value={scanHistory.filter(s => s.result === 'Haemorrhagic').length} 
            icon={<div className="w-6 h-6 rounded-full bg-stroke-hemorrhagic"></div>} 
          />
        </div>
      </motion.div>
    </div>
  );
};

const StatCard = ({ title, value, icon }) => {
  return (
    <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-gray-400 text-sm">{title}</p>
          <p className="text-3xl font-bold mt-1">{value}</p>
        </div>
        <div className="p-2 bg-gray-800 rounded-lg">
          {icon}
        </div>
      </div>
    </div>
  );
};

export default History;