import { useState } from 'react';
import { X } from 'lucide-react';

const EmployeeForm = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    selectedDashboard: 'Admin Dashboard'
  });

  const dashboardOptions = [
    'Admin Dashboard',
    'Doctor Dashboard', 
    'Marketing Dashboard',
    'Agent Dashboard',
    'Reception Dashboard'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleDashboardSelect = (dashboard) => {
    setFormData(prev => ({
      ...prev,
      selectedDashboard: dashboard
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Employee data:', formData);
    // Handle form submission here
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
      <div className="relative bg-white bg-opacity-18 backdrop-blur-xl rounded-3xl p-6 w-[520px] h-[520px] overflow-auto shadow-2xl border border-white border-opacity-40 backdrop-brightness-110">
        {/* Close button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-white bg-opacity-20 hover:bg-opacity-30 transition-all backdrop-blur-sm"
        >
          <X className="w-5 h-5 text-gray-700 hover:text-gray-900" />
        </button>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information Section */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-1 h-6 bg-gradient-to-b from-purple-500 to-blue-500 rounded-full shadow-lg"></div>
              <h2 className="text-gray-800 font-bold text-base tracking-wider">
                BASIC INFORMATION
              </h2>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-gray-700 font-semibold mb-2 text-sm">
                  Full Name
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-2xl border border-white border-opacity-30 bg-white bg-opacity-40 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all text-sm placeholder-gray-500 shadow-inner"
                  placeholder="Enter full name"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2 text-sm">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-2xl border border-white border-opacity-30 bg-white bg-opacity-40 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all text-sm placeholder-gray-500 shadow-inner"
                  placeholder="Enter email address"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2 text-sm">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-2xl border border-white border-opacity-30 bg-white bg-opacity-40 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all text-sm placeholder-gray-500 shadow-inner"
                  placeholder="Enter phone number"
                />
              </div>
            </div>
          </div>

          {/* Role & Permissions Section */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-1 h-6 bg-gradient-to-b from-purple-500 to-blue-500 rounded-full shadow-lg"></div>
              <h2 className="text-gray-800 font-bold text-base tracking-wider">
                ROLE & PERMISSIONS
              </h2>
            </div>
          </div>

          {/* Dashboard Access Section */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-1 h-6 bg-gradient-to-b from-purple-500 to-blue-500 rounded-full shadow-lg"></div>
              <h2 className="text-gray-800 font-bold text-base tracking-wider">
                DASHBOARD ACCESS
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4">
              {dashboardOptions.slice(0, 4).map((dashboard) => (
                <button
                  key={dashboard}
                  type="button"
                  onClick={() => handleDashboardSelect(dashboard)}
                  className={`px-4 py-3 rounded-xl text-sm font-semibold transition-all shadow-md ${
                    formData.selectedDashboard === dashboard
                      ? 'bg-gradient-to-r from-purple-500 to-blue-600 text-white shadow-lg transform scale-105'
                      : 'bg-white bg-opacity-40 backdrop-blur-sm text-gray-700 hover:bg-opacity-60 border border-white border-opacity-30'
                  }`}
                >
                  {dashboard.replace(' Dashboard', '')}
                </button>
              ))}
            </div>
            
            <div className="flex justify-center mb-4">
              <button
                type="button"
                onClick={() => handleDashboardSelect(dashboardOptions[4])}
                className={`px-6 py-3 rounded-xl text-sm font-semibold transition-all shadow-md ${
                  formData.selectedDashboard === dashboardOptions[4]
                    ? 'bg-gradient-to-r from-purple-500 to-blue-600 text-white shadow-lg transform scale-105'
                    : 'bg-white bg-opacity-40 backdrop-blur-sm text-gray-700 hover:bg-opacity-60 border border-white border-opacity-30'
                }`}
              >
                Reception
              </button>
            </div>

            <p className="text-gray-600 text-xs text-center bg-white bg-opacity-30 rounded-lg p-2 backdrop-blur-sm">
              This decides which dashboard UI the user can access
            </p>
          </div>

          {/* Save Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-purple-500 to-blue-600 text-white font-bold py-4 px-6 rounded-2xl hover:from-purple-600 hover:to-blue-700 transition-all shadow-xl hover:shadow-2xl transform hover:scale-[1.02] text-sm tracking-wide"
          >
            Save Employee
          </button>
        </form>
      </div>
    </div>
  );
};

export default EmployeeForm;