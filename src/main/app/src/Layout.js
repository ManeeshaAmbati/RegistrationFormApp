/*import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';

import Menubar from './CommonFiles/Menubar/Menubar';
import Sidebar from './CommonFiles/Sidebar/Sidebar';
import UserMenubar from './CommonFiles/Menubar/UserMenubar';
// import UserSidebar if you want a different sidebar for users

function Layout() {
  const location = useLocation();
  const hideNav = location.pathname === '/' || location.pathname === '/register';

  const email = localStorage.getItem('email');
  const isAdmin = email === 'priya@gmail.com';

  const [sidebarVisible, setSidebarVisible] = useState(true);
  const toggleSidebar = () => setSidebarVisible(prev => !prev);

  return (
    <div className="d-flex" id="wrapper">
      { Sidebar }
      {!hideNav && sidebarVisible && isAdmin && <Sidebar />}
      { {!hideNav && sidebarVisible && (isAdmin ? <Sidebar /> : <UserSidebar />)} }

      <div id="page-content-wrapper">
        { Top Navbar }
        {!hideNav && (isAdmin ? <Menubar toggleSidebar={toggleSidebar} /> : <UserMenubar />)}

        <ToastContainer />

        { Where nested routes will render }
        <div className="container-fluid">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default Layout;
*/


import React, { useState } from "react";
import { useLocation, Outlet } from "react-router-dom";
import Menubar from "./CommonFiles/Menubar/Menubar";
import Sidebar from "./CommonFiles/Sidebar/Sidebar";
import UserMenubar from "./CommonFiles/Menubar/UserMenubar";
import { ToastContainer } from "react-toastify";

function Layout() {
  const location = useLocation();
  const hideNav = location.pathname === "/" || location.pathname === "/register";

  const email = localStorage.getItem("email");
  const isAdmin = email === "priya@gmail.com";

  const [sidebarVisible, setSidebarVisible] = useState(true);
  const toggleSidebar = () => setSidebarVisible((prev) => !prev);

  return (
    <div className="d-flex" id="wrapper">
      {!hideNav && sidebarVisible && isAdmin && <Sidebar />}
      {/* If you want user sidebar later, add here */}

      <div id="page-content-wrapper">
        {!hideNav &&
          (isAdmin ? (
            <Menubar toggleSidebar={toggleSidebar} />
          ) : (
            <UserMenubar />
          ))}
        <ToastContainer />
        
        {/* 👇 The magic: nested routes render here */}
        <div className="container-fluid">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default Layout;
