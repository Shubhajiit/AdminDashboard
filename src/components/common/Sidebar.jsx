// // import { 
// //   Plane, 
// //   Home, 
// //   Mail, 
// //   Bell, 
// //   Heart, 
// //   User, 
// //   SlidersHorizontal,
// //   Lock,
// //   Star 
// // } from 'lucide-react';
// // import { NavLink } from 'react-router-dom';

// // const Sidebar = () => {
// //   const navItems = [
// //     { icon: Home, label: 'Home', to: '/', fillIcon: true },
// //     { icon: Mail, label: 'User', to: '/users', hasNotification: true },
// //     { icon: Bell, label: 'Notifications' },
// //     { icon: Heart, label: 'Saved Places' },
// //     { icon: User, label: 'Account' },
// //     { icon: SlidersHorizontal, label: 'Settings' },
// //   ];

// //   return (
// //     <aside className="w-72 hidden lg:flex flex-col bg-white/50 px-6 py-8 h-full overflow-y-auto border-r border-slate-100">
// //       {/* Logo */}
// //       <div className="flex items-center gap-3 mb-12 px-2">
// //         <div className="text-primary transform -rotate-45">
// //           <Plane className="w-7 h-7 fill-current" />
// //         </div>
// //         <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Tourvisto</h1>
// //       </div>

// //       {/* Navigation */}
// //       <nav className="flex flex-col gap-2 flex-1">
// //         {navItems.map((item, index) => (
// //           item.to ? (
// //             <NavLink
// //               key={index}
// //               to={item.to}
// //               className={({ isActive }) => `flex items-center gap-4 px-4 py-4 rounded-2xl transition-transform ${
// //                 isActive
// //                   ? 'bg-primary text-white shadow-lg shadow-indigo-200 hover:scale-[1.02]'
// //                   : 'text-slate-500 hover:text-primary hover:bg-indigo-50 transition-colors'
// //               }`}
// //             >
// //               <item.icon className={`w-5 h-5 ${item.fillIcon ? 'fill-white/20' : ''}`} />
// //               <span className="text-base">{item.label}</span>
// //               {item.hasNotification && (
// //                 <span className="ml-auto bg-red-500 w-2 h-2 rounded-full"></span>
// //               )}
// //             </NavLink>
// //           ) : (
// //             <a
// //               key={index}
// //               href="#"
// //               className={`flex items-center gap-4 px-4 py-4 rounded-2xl transition-transform text-slate-500 hover:text-primary hover:bg-indigo-50 transition-colors`}
// //             >
// //               <item.icon className={`w-5 h-5`} />
// //               <span className="text-base">{item.label}</span>
// //             </a>
// //           )
// //         ))}
// //       </nav>

      
// //     </aside>
// //   );
// // };

// // export default Sidebar;

// import {
//   Sidebar,
//   SidebarContent,
//   SidebarHeader,
//   SidebarFooter,
//   SidebarGroup,
//   SidebarMenu,
//   SidebarMenuItem,
//   SidebarMenuButton,
// } from "@/components/ui/sidebar"

// import {
//   Plane,
//   Home,
//   Mail,
//   Bell,
//   Heart,
//   User,
//   SlidersHorizontal,
// } from "lucide-react"

// import { NavLink } from "react-router-dom"

// const navItems = [
//   { icon: Home, label: "Home", to: "/" },
//   { icon: Mail, label: "Users", to: "/users", notification: true },
//   { icon: Bell, label: "Notifications", to: "/notifications" },
//   { icon: Heart, label: "Saved Places", to: "/saved" },
//   { icon: User, label: "Account", to: "/account" },
//   { icon: SlidersHorizontal, label: "Settings", to: "/settings" },
// ]

// export default function AppSidebar() {
//   return (
//     <Sidebar collapsible="icon" className="bg-white/50 backdrop-blur">
//       {/* ---------- HEADER ---------- */}
//       <SidebarHeader className="px-4 py-6">
//         <div className="flex items-center gap-3">
//           <div className="text-primary -rotate-45">
//             <Plane className="h-6 w-6 fill-current" />
//           </div>
//           <span className="text-xl font-semibold text-slate-900">
//             Tourvisto
//           </span>
//         </div>
//       </SidebarHeader>

//       {/* ---------- CONTENT ---------- */}
//       <SidebarContent>
//         <SidebarGroup>
//           <SidebarMenu>
//             {navItems.map((item) => (
//               <SidebarMenuItem key={item.label}>
//                 <SidebarMenuButton asChild>
//                   <NavLink
//                     to={item.to}
//                     className={({ isActive }) =>
//                       `
//                       flex items-center gap-4 px-4 py-3 rounded-2xl
//                       transition-all
//                       ${
//                         isActive
//                           ? "bg-primary text-white shadow-lg shadow-indigo-200"
//                           : "text-slate-500 hover:text-primary hover:bg-indigo-50"
//                       }
//                     `
//                     }
//                   >
//                     <item.icon className="h-5 w-5" />
//                     <span className="text-base">{item.label}</span>

//                     {item.notification && (
//                       <span className="ml-auto h-2 w-2 rounded-full bg-red-500" />
//                     )}
//                   </NavLink>
//                 </SidebarMenuButton>
//               </SidebarMenuItem>
//             ))}
//           </SidebarMenu>
//         </SidebarGroup>
//       </SidebarContent>

//       {/* ---------- FOOTER ---------- */}
//       <SidebarFooter className="px-4 py-4">
//         <div className="text-xs text-slate-400">
//           © 2026 Tourvisto
//         </div>
//       </SidebarFooter>
//     </Sidebar>
//   )
// }
