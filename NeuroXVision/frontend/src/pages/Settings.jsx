import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Database, Moon, Sun, Bell, Globe, Info } from 'lucide-react';

const Settings = () => {
  const [darkMode, setDarkMode] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [secureMode, setSecureMode] = useState(true);

  return (
    <div className="max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-4xl font-bold mb-8">Settings</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Settings Menu */}
          <div className="lg:col-span-1">
            <div className="bg-gray-900 rounded-2xl p-6">
              <h2 className="text-xl font-bold mb-4">Preferences</h2>
              <ul className="space-y-2">
                <SettingMenuItem icon={<Shield size={20} />} label="Privacy & Security" active />
                <SettingMenuItem icon={<Bell size={20} />} label="Notifications" />
                <SettingMenuItem icon={<Globe size={20} />} label="Language" />
                <SettingMenuItem icon={<Database size={20} />} label="Data Management" />
                <SettingMenuItem icon={<Info size={20} />} label="About" />
              </ul>
            </div>
          </div>

          {/* Settings Content */}
          <div className="lg:col-span-2">
            <div className="bg-gray-900 rounded-2xl p-6 mb-8">
              <h2 className="text-2xl font-bold mb-6 flex items-center">
                <Shield className="mr-3 text-neon-purple" size={24} />
                Privacy & Security
              </h2>

              <div className="space-y-6">
                {/* Secure Mode Toggle */}
                <SettingToggle
                  icon={<Shield size={20} />}
                  title="Secure Federated Mode"
                  description="Enable federated learning to keep your data private while improving the model"
                  enabled={secureMode}
                  onToggle={setSecureMode}
                />

                {/* Dark Mode Toggle */}
                <SettingToggle
                  icon={darkMode ? <Moon size={20} /> : <Sun size={20} />}
                  title="Dark Mode"
                  description="Use dark theme to reduce eye strain during long analysis sessions"
                  enabled={darkMode}
                  onToggle={setDarkMode}
                />

                {/* Notifications Toggle */}
                <SettingToggle
                  icon={<Bell size={20} />}
                  title="Notifications"
                  description="Receive alerts for scan completions and system updates"
                  enabled={notifications}
                  onToggle={setNotifications}
                />
              </div>
            </div>

            {/* Data Management */}
            <div className="bg-gray-900 rounded-2xl p-6">
              <h2 className="text-2xl font-bold mb-6">Data Management</h2>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center p-4 bg-gray-800 rounded-lg">
                  <div>
                    <h3 className="font-medium">Clear Scan History</h3>
                    <p className="text-sm text-gray-400">Remove all scan results from local storage</p>
                  </div>
                  <button className="text-red-400 hover:text-red-300 font-medium">
                    Clear
                  </button>
                </div>
                
                <div className="flex justify-between items-center p-4 bg-gray-800 rounded-lg">
                  <div>
                    <h3 className="font-medium">Export Data</h3>
                    <p className="text-sm text-gray-400">Download your scan history and reports</p>
                  </div>
                  <button className="text-neon-purple hover:text-purple-400 font-medium">
                    Export
                  </button>
                </div>
                
                <div className="flex justify-between items-center p-4 bg-gray-800 rounded-lg">
                  <div>
                    <h3 className="font-medium">Reset Preferences</h3>
                    <p className="text-sm text-gray-400">Restore default settings</p>
                  </div>
                  <button className="text-red-400 hover:text-red-300 font-medium">
                    Reset
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const SettingMenuItem = ({ icon, label, active }) => {
  return (
    <li>
      <button
        className={`w-full flex items-center px-4 py-3 rounded-lg text-left transition-colors ${
          active 
            ? 'bg-gray-800 text-neon-purple' 
            : 'hover:bg-gray-800 text-gray-300'
        }`}
      >
        <span className="mr-3">{icon}</span>
        {label}
      </button>
    </li>
  );
};

const SettingToggle = ({ icon, title, description, enabled, onToggle }) => {
  return (
    <div className="flex items-start">
      <div className="mr-4 mt-1 text-neon-purple">
        {icon}
      </div>
      <div className="flex-1">
        <h3 className="font-medium mb-1">{title}</h3>
        <p className="text-sm text-gray-400 mb-3">{description}</p>
      </div>
      <div className="relative inline-block w-12 h-6">
        <input
          type="checkbox"
          className="opacity-0 w-0 h-0 peer"
          checked={enabled}
          onChange={() => onToggle(!enabled)}
        />
        <span
          className={`absolute cursor-pointer top-0 left-0 right-0 bottom-0 bg-gray-700 rounded-full transition-all duration-300 ${
            enabled ? 'bg-neon-purple' : ''
          }`}
        ></span>
        <span
          className={`absolute h-4 w-4 bg-white rounded-full left-1 top-1 transition-all duration-300 ${
            enabled ? 'transform translate-x-6' : ''
          }`}
        ></span>
      </div>
    </div>
  );
};

export default Settings;