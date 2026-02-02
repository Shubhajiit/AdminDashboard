// import { Search, Plus, List, Grid3X3 } from 'lucide-react';

// const User = () => {
//   // Sample employee data based on the image
//   const employees = [
//     {
//       id: 1,
//       name: 'Suresh',
//       role: 'admin',
//       department: 'subadmin',
//       joinDate: 'Oct 12, 2023',
//       status: 'ACTIVE',
//       avatar: '/api/placeholder/32/32'
//     },
//     {
//       id: 2,
//       name: 'Sampad',
//       role: 'agent',
//       department: 'agent',
//       joinDate: 'Nov 05, 2023',
//       status: 'ACTIVE',
//       avatar: '/api/placeholder/32/32'
//     },
//     {
//       id: 3,
//       name: 'Subhajit basak',
//       role: 'subadmin',
//       department: 'subadmin',
//       joinDate: 'Jan 21, 2024',
//       status: 'ACTIVE',
//       avatar: '/api/placeholder/32/32'
//     }
//   ];

//   const filterButtons = [
//     { id: 'all', label: 'All', active: true },
//     { id: 'marketing_agent', label: 'marketing_agent' },
//     { id: 'subadmin', label: 'subadmin' },
//     { id: 'agent', label: 'agent' },
//     { id: 'hr_manager', label: 'hr_manager' }
//   ];

//   return (
//     <div className="p-6">
//       {/* Header with Search and Add Employee */}
//       <div className="flex justify-between items-center mb-6">
//         <div className="relative flex-1 max-w-md">
//           <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
//           <input 
//             type="text" 
//             placeholder="Search by name, role, department..."
//             className="pl-10 pr-4 py-2 w-full border border-gray-200 rounded-lg focus:outline-none focus:border-blue-500"
//           />
//         </div>
//         <button className="ml-4 bg-purple-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-purple-700 transition-colors">
//           <Plus className="h-4 w-4" />
//           Add Employee
//         </button>
//       </div>

//       {/* Filter Buttons */}
//       <div className="flex gap-2 mb-6">
//         {filterButtons.map((filter) => (
//           <button 
//             key={filter.id}
//             className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
//               filter.active 
//                 ? 'bg-purple-600 text-white' 
//                 : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
//             }`}
//           >
//             {filter.label}
//           </button>
//         ))}
//       </div>

//       {/* Employee Overview Card */}
//       <div className="bg-gradient-to-r from-purple-600 to-purple-700 rounded-xl p-6 mb-6 text-white">
//         <h2 className="text-2xl font-semibold mb-2">Employee Overview</h2>
//         <p className="text-purple-100 mb-6">Current staff summary across all departments</p>
        
//         <div className="flex gap-8">
//           <div className="text-center">
//             <div className="text-3xl font-bold mb-1">3</div>
//             <div className="text-purple-100 text-sm">TOTAL STAFF</div>
//           </div>
//           <div className="text-center">
//             <div className="text-3xl font-bold mb-1">3</div>
//             <div className="text-purple-100 text-sm">ACTIVE</div>
//           </div>
//           <div className="text-center">
//             <div className="text-3xl font-bold mb-1">0</div>
//             <div className="text-purple-100 text-sm">INACTIVE</div>
//           </div>
//         </div>
//       </div>

//       {/* All Employees Section */}
//       <div className="bg-white rounded-lg shadow-sm">
//         <div className="flex justify-between items-center p-4 border-b">
//           <h3 className="text-lg font-semibold text-gray-800">ALL EMPLOYEES</h3>
//           <div className="flex gap-2">
//             <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
//               <List className="h-4 w-4 text-gray-500" />
//             </button>
//             <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
//               <Grid3X3 className="h-4 w-4 text-gray-500" />
//             </button>
//           </div>
//         </div>

//         {/* Employee List */}
//         <div className="p-4">
//           {employees.map((employee) => (
//             <div key={employee.id} className="flex items-center justify-between py-4 border-b border-gray-100 last:border-b-0">
//               <div className="flex items-center gap-3">
//                 <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
//                   <div className="w-8 h-8 rounded-full bg-purple-300"></div>
//                 </div>
//                 <div>
//                   <div className="font-medium text-gray-900">{employee.name}</div>
//                   <div className="text-sm text-gray-500">
//                     {employee.role} • {employee.department}
//                   </div>
//                 </div>
//               </div>
              
//               <div className="flex items-center gap-4">
//                 <div className="text-sm text-gray-500">
//                   {employee.joinDate}
//                 </div>
//                 <span className="px-3 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
//                   {employee.status}
//                 </span>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default User;


import { Search, Plus, List, Grid3X3, Users, UserCheck, UserX } from 'lucide-react';

const User = () => {
  // Sample employee data based on the image
  const employees = [
    {
      id: 1,
      name: 'Suresh',
      role: 'admin',
      department: 'subadmin',
      joinDate: 'Oct 12, 2023',
      status: 'ACTIVE',
      avatar: '/api/placeholder/32/32'
    },
    {
      id: 2,
      name: 'Sampad',
      role: 'agent',
      department: 'agent',
      joinDate: 'Nov 05, 2023',
      status: 'ACTIVE',
      avatar: '/api/placeholder/32/32'
    },
    {
      id: 3,
      name: 'Subhajit basak',
      role: 'subadmin',
      department: 'subadmin',
      joinDate: 'Jan 21, 2024',
      status: 'ACTIVE',
      avatar: '/api/placeholder/32/32'
    }
  ];

  const overviewStats = [
    { label: "Total Staff", value: "3" },
    { label: "Active", value: "3" },
    { label: "Inactive", value: "0" },
  ];

  const filterButtons = [
    { id: 'all', label: 'All', active: true },
    { id: 'marketing_agent', label: 'marketing_agent' },
    { id: 'subadmin', label: 'subadmin' },
    { id: 'agent', label: 'agent' },
    { id: 'hr_manager', label: 'hr_manager' }
  ];

  return (
    <div className="bg-[#EEF1FA] px-6 py-6 space-y-6 min-h-full">

      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="tracking-widest text-slate-600 font-medium text-sm">
          USER MANAGEMENT
        </h2>

        <img
          src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100"
          className="w-8 h-8 rounded-full object-cover"
          alt="profile"
        />
      </div>

      {/* Overview */}
      <div className="bg-white rounded-2xl px-6 py-5 shadow-sm">
        <h3 className="text-slate-800 font-medium text-base mb-1">
          Employee Overview
        </h3>
        <p className="text-slate-400 text-xs mb-4">
          Current staff summary across all departments
        </p>

        <div className="grid grid-cols-3 gap-4 text-center">
          {overviewStats.map((stat, index) => (
            <div key={index}>
              <p className="text-xl font-semibold text-slate-900">
                {stat.value}
              </p>
              <p className="text-slate-400 text-xs">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Search and Filter Section */}
      <div className="bg-white rounded-2xl p-6 shadow-sm">
        {/* Search and Add Employee */}
        <div className="flex justify-between items-center mb-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search by name, role, department..."
              className="pl-10 pr-4 py-2 w-full border border-slate-200 rounded-lg focus:outline-none focus:border-slate-300 text-sm"
            />
          </div>
          <button className="ml-4 bg-slate-100 text-slate-600 px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-slate-200 transition-colors text-sm">
            <Plus className="h-4 w-4" />
            Add Employee
          </button>
        </div>

        {/* Filter Buttons */}
        <div className="flex gap-2 flex-wrap">
          {filterButtons.map((filter) => (
            <button 
              key={filter.id}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                filter.active 
                  ? 'bg-slate-100 text-slate-900' 
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {/* All Employees Section */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100">
        <div className="flex justify-between items-center p-5 border-b border-slate-100">
          <h3 className="text-slate-700 font-medium text-sm">ALL EMPLOYEES</h3>
          <div className="flex gap-2">
            <button className="p-2 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors">
              <List className="h-4 w-4 text-slate-600" />
            </button>
            <button className="p-2 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors">
              <Grid3X3 className="h-4 w-4 text-slate-600" />
            </button>
          </div>
        </div>

        {/* Employee List */}
        <div className="p-5">
          {employees.map((employee, index) => (
            <div 
              key={employee.id} 
              className={`flex items-center justify-between py-4 ${
                index !== employees.length - 1 ? 'border-b border-slate-100' : ''
              } hover:bg-slate-50 -mx-5 px-5 rounded-lg transition-all cursor-pointer`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-medium text-slate-900 text-sm">{employee.name}</div>
                  <div className="text-xs text-slate-400">
                    {employee.role} • {employee.department}
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="text-xs text-slate-400">
                  {employee.joinDate}
                </div>
                <span className="px-3 py-1 bg-green-100 text-green-600 text-xs font-medium rounded-full">
                  {employee.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default User;
