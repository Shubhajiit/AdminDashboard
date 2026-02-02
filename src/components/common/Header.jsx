import { Search, Bell, Mail } from 'lucide-react';

const Header = () => {
  return (
    <header className="flex items-center justify-between gap-4 px-6 py-4 flex-shrink-0">
      <div>
        <h2 className="text-xl font-semibold text-slate-900 tracking-tight">Hello, Sampad</h2>
        <p className="text-slate-400 text-sm">Welcome back!</p>
      </div>
      
      <div className="flex items-center gap-3">
        <div className="relative hidden md:block">
          <input 
            type="text" 
            placeholder="Search" 
            className="pl-4 pr-10 py-2 w-56 bg-slate-50 rounded-xl text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-100 placeholder-slate-400 text-sm"
          />
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        </div>
        <button className="p-2 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors relative">
          <Bell className="w-4 h-4 text-slate-600" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        <button className="p-2 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors">
          <Mail className="w-4 h-4 text-slate-600" />
        </button>
      </div>
    </header>
  );
};

export default Header;