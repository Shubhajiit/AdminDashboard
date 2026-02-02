


import { 
  Plane, 
  Home, 
  Mail, 
  Bell, 
  Heart, 
  User, 
  SlidersHorizontal
} from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useSidebar } from '@/components/ui/sidebar';

// import { 
//   Plane, 
//   Home, 
//   Mail, 
//   Bell, 
//   Heart, 
//   User, 
//   SlidersHorizontal
// } from 'lucide-react';
// import { NavLink } from 'react-router-dom';
// import { useSidebar } from '@/components/ui/sidebar';

export default function AppSidebar() {
  const { open } = useSidebar();
  
  const navItems = [
    { icon: Home, label: 'Home', to: '/', fillIcon: true },
    { icon: Mail, label: 'User', to: '/users', hasNotification: true },
    { icon: Bell, label: 'Notifications' },
    { icon: Heart, label: 'Saved Places' },
    { icon: User, label: 'Account' },
    { icon: SlidersHorizontal, label: 'Settings' },
  ];

  return (
    <aside
      className={`${open ? 'w-72' : 'w-16'} lg:transition-all lg:duration-300 flex flex-col bg-white/50 ${
        open ? 'px-6' : 'px-2'
      } py-6 h-full overflow-y-auto border-r border-slate-100`}
    >
      {/* Logo */}
      <div
        className={`flex items-center ${
          open ? 'gap-3' : ''
        } mb-10 ${open ? 'px-2' : ''} ${
          open ? '' : 'justify-center'
        }`}
      >
        <div className="text-primary transform -rotate-45">
          <Plane className="w-6 h-6 fill-current" />
        </div>
        {open && (
          <h1 className="text-lg font-medium tracking-tight text-slate-900">
            RMDocto
          </h1>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-5 flex-1">
        {navItems.map((item, index) =>
          item.to ? (
            <NavLink
              key={index}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center ${
                  open ? 'gap-3 px-4' : 'px-2'
                } py-3 rounded-xl transition-transform ${
                  open ? '' : 'justify-center'
                } ${
                  isActive
                    ? 'bg-primary text-white shadow-md shadow-indigo-200'
                    : 'text-slate-500 hover:text-primary hover:bg-indigo-50 transition-colors'
                }`
              }
              title={!open ? item.label : undefined}
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              {open && (
                <span className="text-sm font-medium">
                  {item.label}
                </span>
              )}
              {open && item.hasNotification && (
                <span className="ml-auto bg-red-500 w-2 h-2 rounded-full"></span>
              )}
            </NavLink>
          ) : (
            <a
              key={index}
              href="#"
              className={`flex items-center ${
                open ? 'gap-3 px-4' : 'px-2'
              } py-3 rounded-xl ${
                open ? '' : 'justify-center'
              } text-slate-500 hover:text-primary hover:bg-indigo-50 transition-colors`}
              title={!open ? item.label : undefined}
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              {open && (
                <span className="text-sm font-medium">
                  {item.label}
                </span>
              )}
            </a>
          )
        )}
      </nav>
    </aside>
  );
}
