// import {
//   BriefcaseMedical,
//   Users,
//   CalendarDays,
//   Wallet,
// } from "lucide-react";

// const Dashboard = () => {
//   return (
//     <div className="bg-[#EEF1FA] px-6 py-6 space-y-8 min-h-full">

//       {/* Admin Panel Header */}
//       <div className="flex items-center justify-between">
//         <h2 className="tracking-widest text-slate-600 font-medium text-sm">
//           ADMIN PANEL
//         </h2>

//         <img
//           src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100"
//           className="w-8 h-8 rounded-full object-cover"
//           alt="profile"
//         />
//       </div>

//       {/* ===== Glassmorphism Dashboard Overview ===== */}
//       <div className="relative overflow-hidden rounded-[2.8rem] px-10 py-8 text-white">

//         {/* Glass Background */}
//         <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/80 via-indigo-400/70 to-purple-500/80 backdrop-blur-xl"></div>

//         {/* Liquid Glow Effects */}
//         <div className="absolute -top-24 -left-24 w-72 h-72 bg-pink-400/30 rounded-full blur-3xl"></div>
//         <div className="absolute bottom-0 -right-24 w-72 h-72 bg-blue-400/30 rounded-full blur-3xl"></div>

//         {/* Glass Border */}
//         <div className="absolute inset-0 rounded-[2.8rem] border border-white/20"></div>

//         {/* Content */}
//         <div className="relative z-10">
//           <h3 className="text-3xl font-semibold mb-1 tracking-tight">
//             Dashboard Overview
//           </h3>
//           <p className="text-indigo-100/90 mb-8 text-sm">
//             Real-time hospital performance
//           </p>

//           <div className="grid grid-cols-4 gap-8 text-center">
//             <div>
//               <p className="text-3xl font-bold">48</p>
//               <p className="text-indigo-100/80 text-sm">Employees</p>
//             </div>
//             <div>
//               <p className="text-3xl font-bold">12</p>
//               <p className="text-indigo-100/80 text-sm">Doctors</p>
//             </div>
//             <div>
//               <p className="text-3xl font-bold">1.2k</p>
//               <p className="text-indigo-100/80 text-sm">Patients</p>
//             </div>
//             <div>
//               <p className="text-3xl font-bold">₹1L+</p>
//               <p className="text-indigo-100/80 text-sm">Revenue</p>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* System Status */}
//       <div>
//         <h3 className="tracking-widest text-slate-600 mb-4 text-sm">
//           SYSTEM STATUS
//         </h3>

//         <div className="bg-white rounded-2xl px-8 py-6 grid grid-cols-3 text-center shadow-sm">
//           <div>
//             <p className="text-green-600 font-medium text-base">Online</p>
//             <p className="text-slate-400 text-sm">Server</p>
//           </div>
//           <div>
//             <p className="text-yellow-500 font-medium text-base">Normal</p>
//             <p className="text-slate-400 text-sm">Queue</p>
//           </div>
//           <div>
//             <p className="text-red-500 font-medium text-base">0</p>
//             <p className="text-slate-400 text-sm">Alerts</p>
//           </div>
//         </div>
//       </div>

//       {/* Quick Stats */}
//       <div>
//         <h3 className="tracking-widest text-slate-600 mb-6 text-sm">
//           QUICK STATS
//         </h3>

//         <div className="grid grid-cols-2 gap-6">
//           <StatCard
//             icon={<BriefcaseMedical />}
//             title="Employees"
//             value="48"
//           />
//           <StatCard
//             icon={<Users />}
//             title="Patients"
//             value="1,240"
//           />
//           <StatCard
//             icon={<CalendarDays />}
//             title="Appointments"
//             value="320"
//           />
//           <StatCard
//             icon={<Wallet />}
//             title="Wallet Balance"
//             value="₹1,20,500"
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Dashboard;

// /* ===== Reusable Stat Card ===== */
// const StatCard = ({ icon, title, value }) => (
//   <div className="bg-white rounded-xl p-4 shadow-sm">
//     <div className="flex items-center justify-between mb-3">
//       <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center text-indigo-600">
//         {icon}
//       </div>
//       <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-600 font-medium">
//         LIVE
//       </span>
//     </div>

//     <p className="text-slate-400 mb-1 text-sm">{title}</p>
//     <p className="text-2xl font-semibold text-slate-900">{value}</p>
//   </div>
// );

import {
  BriefcaseMedical,
  Users,
  CalendarDays,
  Wallet,
  Bell,
} from "lucide-react";

const Dashboard = () => {
  const overviewStats = [
    { label: "Employees", value: "48" },
    { label: "Doctors", value: "12" },
    { label: "Patients", value: "1.2k" },
    { label: "Revenue", value: "₹1L+" },
  ];

  const quickStats = [
    { icon: BriefcaseMedical, title: "Employees", value: "48" },
    { icon: Users, title: "Patients", value: "1,240" },
    { icon: CalendarDays, title: "Appointments", value: "320" },
    { icon: Wallet, title: "Wallet Balance", value: "₹1,20,500" },
  ];

  return (
    <div className="bg-[#EEF1FA] px-6 py-6 space-y-6 min-h-full">

      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="tracking-widest text-slate-600 font-medium text-sm">
          ADMIN PANEL
        </h2>

        <img
          src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100"
          className="w-8 h-8 rounded-full object-cover"
          alt="profile"
        />
      </div>

      {/* Dashboard Overview */}
      <div className="bg-white rounded-2xl px-6 py-5 shadow-sm">
        <h3 className="text-slate-800 font-medium text-base mb-1">
          Dashboard Overview
        </h3>
        <p className="text-slate-400 text-xs mb-4">
          Real-time hospital performance
        </p>

        <div className="grid grid-cols-4 gap-4 text-center">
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

      {/* System Status */}
      <div className="bg-white rounded-2xl px-6 py-5 shadow-sm">
        <h3 className="text-slate-800 font-medium text-base mb-1">
          System Status
        </h3>
        <p className="text-slate-400 text-xs mb-4">
          Current system performance
        </p>

        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-xl font-semibold text-green-600">Online</p>
            <p className="text-slate-400 text-xs">Server</p>
          </div>
          <div>
            <p className="text-xl font-semibold text-yellow-500">Normal</p>
            <p className="text-slate-400 text-xs">Queue</p>
          </div>
          <div>
            <p className="text-xl font-semibold text-red-500">0</p>
            <p className="text-slate-400 text-xs">Alerts</p>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div>
        <h3 className="text-slate-700 font-medium text-sm mb-4 tracking-wide">
          QUICK STATS
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {quickStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition cursor-pointer border border-slate-100"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-slate-900 font-medium text-sm">
                      {stat.title}
                    </h4>
                    <p className="text-2xl font-semibold text-slate-900 mt-1">
                      {stat.value}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;


