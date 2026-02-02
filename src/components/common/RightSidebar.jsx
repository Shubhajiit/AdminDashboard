
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  UserPlus,
  Users,
  Wallet,
  Pill,
  FlaskConical,
  BarChart3,
  ChevronRight,
} from "lucide-react";
import EmployeeForm from "../EmployeeForm";

const actions = [
  {
    label: "Add Employee",
    icon: UserPlus,
  },
  {
    label: "Add Patient",
    icon: Users,
  },
  {
    label: "Create Payroll",
    icon: Wallet,
  },
  {
    label: "Medicine Management",
    icon: Pill,
  },
  {
    label: "Lab Management",
    icon: FlaskConical,
  },
  {
    label: "Reports & Analytics",
    icon: BarChart3,
  },
];

const AdminActionsSidebar = () => {
  const [isEmployeeFormOpen, setIsEmployeeFormOpen] = useState(false);
  const navigate = useNavigate();

  const handleActionClick = (actionLabel) => {
    if (actionLabel === "Add Employee") {
      setIsEmployeeFormOpen(true);
    } else if (actionLabel === "Medicine Management") {
      navigate("/medicine-management");
    }
  };

  return (
    <>
    <aside className="w-full lg:w-[300px] xl:w-[320px] 2xl:w-[360px] bg-[#EEF1FA] p-4 lg:p-6 lg:rounded-2xl h-full flex flex-col">
      
      {/* Title */}
      <h2 className="text-slate-700 font-medium tracking-widest text-xs mb-5">
        ADMIN ACTIONS
      </h2>

      {/* Action List - NOT Scrollable */}
      <div className="space-y-3 flex-1">
        {actions.map((item, index) => {
          const Icon = item.icon;
          return (
            <button
              key={index}
              onClick={() => handleActionClick(item.label)}
              className="w-full bg-white rounded-xl px-4 py-3 flex items-center justify-between shadow-sm hover:shadow-md transition"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center">
                  <Icon className="w-4 h-4 text-indigo-600" />
                </div>
                <span className="text-slate-700 font-medium text-sm">
                  {item.label}
                </span>
              </div>

              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>
          );
        })}
      </div>

      {/* Recent Activity */}
      <div className="mt-8">
        <h2 className="text-slate-700 font-medium tracking-widest text-xs mb-5">
          RECENT ACTIVITY
        </h2>

        <div className="space-y-4">
          
          <div className="bg-white rounded-2xl px-6 py-5 shadow-sm">
            <p className="text-slate-900 font-medium text-sm mb-1">
              New doctor added
            </p>
            <p className="text-slate-400 text-xs">
              Dr. Alex Morgan
            </p>
          </div>

          <div className="bg-white rounded-2xl px-6 py-5 shadow-sm">
            <p className="text-slate-900 font-medium text-sm mb-1">
              Appointment booked
            </p>
            <p className="text-slate-400 text-xs">
              Patient: Rahul Das
            </p>
          </div>

         
        </div>
      </div>
    </aside>

    {/* Employee Form Modal */}
    <EmployeeForm 
      isOpen={isEmployeeFormOpen} 
      onClose={() => setIsEmployeeFormOpen(false)} 
    />
    </>
  );
};

export default AdminActionsSidebar;

