import {
  Package,
  AlertTriangle,
  ShoppingCart,
  Plus,
  FileText,
  Truck,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const MedicineManagement = () => {
  const navigate = useNavigate();

  const overviewStats = [
    { label: "Medicines", value: "320" },
    { label: "Low Stock", value: "18" },
    { label: "Sold", value: "94" },
    { label: "Revenue", value: "₹45K" },
  ];

  const quickAccessItems = [
    { title: "All Medicines", description: "View medicines", icon: Package },
    { title: "Low Stock", description: "Check shortages", icon: AlertTriangle },
    { title: "Sales", description: "View sales", icon: ShoppingCart },
    { title: "Add Medicine", description: "Add new item", icon: Plus },
    { title: "Invoices", description: "View invoices", icon: FileText },
    { title: "Suppliers", description: "Manage suppliers", icon: Truck },
  ];

  const handleQuickAccessClick = (title) => {
    if (title === "Add Medicine") {
      navigate("/add-medicine");
    }
    // Add other navigation logic here for other items if needed
  };

  return (
    <div className="bg-[#EEF1FA] px-6 py-6 space-y-6 min-h-full">

      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="tracking-widest text-slate-600 font-medium text-sm">
          MEDICINE MANAGEMENT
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
          Pharmacy Overview
        </h3>
        <p className="text-slate-400 text-xs mb-4">
          Today’s medicine summary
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

      {/* Quick Access */}
      <div>
        <h3 className="text-slate-700 font-medium text-sm mb-4 tracking-wide">
          QUICK ACCESS
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {quickAccessItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition cursor-pointer border border-slate-100"
                onClick={() => handleQuickAccessClick(item.title)}
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-slate-900 font-medium text-sm">
                      {item.title}
                    </h4>
                    <p className="text-slate-400 text-xs">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Recent Transactions */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
          <h4 className="text-slate-700 font-medium text-sm mb-4">
            Recent Transactions
          </h4>

          <div className="space-y-3 text-sm">
            {[
              ["Paracetamol 500mg", "Sold 50 units", "+₹1,250"],
              ["Amoxicillin 250mg", "Sold 30 units", "+₹900"],
              ["Aspirin 75mg", "Sold 25 units", "+₹500"],
            ].map(([name, info, amount], i) => (
              <div key={i} className="flex justify-between">
                <div>
                  <p className="text-slate-900 font-medium">{name}</p>
                  <p className="text-slate-400 text-xs">{info}</p>
                </div>
                <span className="text-green-600 font-medium text-sm">
                  {amount}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Low Stock */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
          <h4 className="text-slate-700 font-medium text-sm mb-4">
            Low Stock Alerts
          </h4>

          <div className="space-y-3 text-sm">
            {[
              ["Ibuprofen 400mg", "5 units left"],
              ["Metformin 500mg", "8 units left"],
              ["Omeprazole 20mg", "3 units left"],
            ].map(([name, info], i) => (
              <div key={i} className="flex justify-between">
                <div>
                  <p className="text-slate-900 font-medium">{name}</p>
                  <p className="text-slate-400 text-xs">{info}</p>
                </div>
                <span className="text-red-600 text-xs font-medium">
                  Low
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default MedicineManagement;
