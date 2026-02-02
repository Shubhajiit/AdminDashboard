import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import AppSidebar from "@/components/sidebar";
import Header from './common/Header';
import RightSidebar from './common/RightSidebar';
import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';

const Layout = ({ children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Close mobile menu on window resize if screen becomes larger
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024 && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isMobileMenuOpen]);

  return (
    <SidebarProvider>
      <div className="bg-[#f8f9fc] text-slate-500 font-medium text-sm h-screen flex overflow-hidden selection:bg-indigo-100 selection:text-indigo-700">
        {/* Desktop Sidebar - Hidden on mobile */}
        <div className="hidden lg:block">
          <AppSidebar />
        </div>
        
        {/* Mobile Sidebar Overlay */}
        {isMobileMenuOpen && (
          <div className="lg:hidden fixed inset-0 z-50 flex">
            <div 
              className="fixed inset-0 bg-black/50 backdrop-blur-sm" 
              onClick={() => setIsMobileMenuOpen(false)}
            ></div>
            <div className="relative bg-white w-72 h-full shadow-2xl transform transition-transform duration-300 ease-out">
              <div className="p-4 border-b border-gray-200">
                <button 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="absolute right-4 top-4 p-2 hover:bg-gray-100 rounded-md transition-colors z-10"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <div className="overflow-y-auto h-full pb-20" onClick={() => setIsMobileMenuOpen(false)}>
                <div className="w-72 flex flex-col bg-white/50 px-6 py-6 h-full border-r border-slate-100">
                  {/* Mobile Sidebar Content */}
                  <div className="flex items-center gap-3 mb-10 px-2">
                    <div className="text-primary transform -rotate-45">
                      <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                        <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/>
                      </svg>
                    </div>
                    <h1 className="text-lg font-medium tracking-tight text-slate-900">
                      RMDocto
                    </h1>
                  </div>
                  
                  {/* Mobile Navigation */}
                  <nav className="flex flex-col gap-5 flex-1">
                    {[
                      { icon: 'home', label: 'Home', to: '/' },
                      { icon: 'mail', label: 'User', to: '/users', hasNotification: true },
                      { icon: 'bell', label: 'Notifications' },
                      { icon: 'heart', label: 'Saved Places' },
                      { icon: 'user', label: 'Account' },
                      { icon: 'settings', label: 'Settings' },
                    ].map((item, index) => (
                      item.to ? (
                        <NavLink
                          key={index}
                          to={item.to}
                          className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                              isActive
                                ? 'bg-primary text-white shadow-md shadow-indigo-200'
                                : 'text-slate-500 hover:text-primary hover:bg-indigo-50 transition-colors'
                            }`
                          }
                        >
                          {item.icon === 'home' && <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m3 12 2-2m0 0 7-7 7 7M5 10v10a1 1 0 0 0 1 1h3m10-11 2 2m-2-2v10a1 1 0 0 1-1 1h-3m-6 0a1 1 0 0 0 1-1v-4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v4a1 1 0 0 0 1 1m-6 0h6" /></svg>}
                          {item.icon === 'mail' && <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 6l8 7 8-7M4 6v10a2 2 0 002 2h12a2 2 0 002-2V6" /></svg>}
                          {item.icon === 'bell' && <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5v-5zM4.868 2.37A9.978 9.978 0 016 2c5.523 0 10 4.477 10 10a9.958 9.958 0 01-1.043 4.572" /></svg>}
                          {item.icon === 'heart' && <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>}
                          {item.icon === 'user' && <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>}
                          {item.icon === 'settings' && <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>}
                          <span className="text-sm font-medium">
                            {item.label}
                          </span>
                          {item.hasNotification && (
                            <span className="ml-auto bg-red-500 w-2 h-2 rounded-full"></span>
                          )}
                        </NavLink>
                      ) : (
                        <a
                          key={index}
                          href="#"
                          className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-500 hover:text-primary hover:bg-indigo-50 transition-colors"
                        >
                          {item.icon === 'bell' && <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5v-5zM4.868 2.37A9.978 9.978 0 016 2c5.523 0 10 4.477 10 10a9.958 9.958 0 01-1.043 4.572" /></svg>}
                          {item.icon === 'heart' && <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>}
                          {item.icon === 'user' && <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>}
                          {item.icon === 'settings' && <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>}
                          <span className="text-sm font-medium">
                            {item.label}
                          </span>
                        </a>
                      )
                    ))}
                  </nav>
                </div>
              </div>
            </div>
          </div>
        )}
        
        <div className="flex-1 flex flex-col h-full overflow-hidden">
          <div className="flex items-center border-b border-slate-100 bg-white">
            {/* Mobile Menu Trigger */}
            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden ml-4 my-3 p-2 hover:bg-gray-100 rounded-md transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            
            {/* Desktop Sidebar Trigger */}
            <div className="hidden lg:block">
              <SidebarTrigger className="ml-4 my-3" />
            </div>
            
            <div className="flex-1">
              <Header />
            </div>
          </div>
          
          <main className="flex-1 overflow-y-auto">
            {children}
          </main>
        </div>
        
        {/* Desktop Right Sidebar - Hidden on mobile */}
        <div className="hidden lg:block">
          <RightSidebar />
        </div>
      </div>
    </SidebarProvider>
  );
};

export default Layout;