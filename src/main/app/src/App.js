/*

import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

import LoginPage from './components/Login/Login';
import Welcome from './components/Login/Welcome';
import Register from './components/Register/Register';
import Menubar from './CommonFiles/Menubar/Menubar';
import Sidebar from './CommonFiles/Sidebar/Sidebar';
import AddFood from './pages/AddFood/AddFood';
import ListFood from './pages/ListFood/ListFood';
import Orders from './pages/Orders/Orders';
import { useState } from 'react';
import { ToastContainer } from 'react-toastify';


function Layout({ children }) {
  const location = useLocation();
  const hideSidebarAndMenubar = location.pathname === '/login' || location.pathname === '/register';
  const [sidebarVisible,setSidebarVisible]=useState(true);
  const toggleSidebar=()=>{
	setSidebarVisible(prev => !prev);
  }
  return (
    <div className="d-flex" id="wrapper">
      {!hideSidebarAndMenubar  && sidebarVisible && <Sidebar />}
      <div id="page-content-wrapper">
        {!hideSidebarAndMenubar && <Menubar  toggleSidebar={toggleSidebar}/>}
		<ToastContainer/>
        <div className="container-fluid">{children}</div>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/register" element={<Register />} />
          <Route path="/welcome" element={<Welcome />} /> 
          <Route path="/add" element={<AddFood />} />
          <Route path="/list" element={<ListFood />} />
		  <Route path="/orders" element={<Orders />} />
		  <Route path="/list" element={<ListFood />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;



*/




/*
import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

import LoginPage from './components/Login/Login';
import Welcome from './components/Login/Welcome';
import Register from './components/Register/Register';
import Menubar from './CommonFiles/Menubar/Menubar';
import Sidebar from './CommonFiles/Sidebar/Sidebar';
import UserMenubar from './CommonFiles/Menubar/UserMenubar';

import AddFood from './pages/AddFood/AddFood';
import ListFood from './pages/ListFood/ListFood';
import Orders from './pages/Orders/Orders';
import ContactUs from './pages/Contactus/ContactUs';
import Home from './pages/Home/Home';
import FoodDetails from './pages/FoodDetails/FoodDetails';
import ExploreFood from './pages/ExploreFood/ExploreFood';
import { useState } from 'react';
import { ToastContainer } from 'react-toastify';

function Layout({ children }) {
  const location = useLocation();
  const hideNav = location.pathname === '/' || location.pathname === '/register';
  
  const email = localStorage.getItem('email');
  const isAdmin = email === 'priya@gmail.com';

  const [sidebarVisible, setSidebarVisible] = useState(true);
  const toggleSidebar = () => setSidebarVisible(prev => !prev);

  return (
    <div className="d-flex" id="wrapper">
    
	  {!hideNav && sidebarVisible && isAdmin && <Sidebar /> }
	  

      <div id="page-content-wrapper">
        {!hideNav && (isAdmin ? <Menubar toggleSidebar={toggleSidebar} /> : <UserMenubar />)}
        <ToastContainer />
        <div className="container-fluid">{children}</div>
      </div>
    </div>
  );
}



function App() {
  return (
    <Router>
      <Routes>
       
        <Route path="/" element={<LoginPage />} />
        <Route path="/register" element={<Register />} />

        <Route
          
		  path=""
          element={
            <Layout>
              <Routes>
                <Route path="welcome" element={<Welcome />} />
                <Route path="add" element={<AddFood />} />
                <Route path="list" element={<ListFood />} />
                <Route path="orders" element={<Orders />} />
				<Route path="home" element={<Home />} />
				<Route path="contactus" element={<ContactUs />} />
				<Route path="explorefood" element={<ExploreFood />} />
				<Route path="foods/:id" element={<FoodDetails />} />
              </Routes>
            </Layout>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;*/




import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import LoginPage from './components/Login/Login';
import Welcome from './components/Login/Welcome';
import Register from './components/Register/Register';
import Menubar from './CommonFiles/Menubar/Menubar';
import Sidebar from './CommonFiles/Sidebar/Sidebar';
import UserMenubar from './CommonFiles/Menubar/UserMenubar';

import AddFood from './pages/AddFood/AddFood';
import ListFood from './pages/ListFood/ListFood';
import Orders from './pages/Orders/Orders';
import ContactUs from './pages/Contactus/ContactUs';
import Home from './pages/Home/Home';
import FoodDetails from './pages/FoodDetails/FoodDetails';
import ExploreFood from './pages/ExploreFood/ExploreFood';
import Cart from './pages/Cart/Cart';
import PlaceOrder from './pages/PlaceOrder/PlaceOrder';
import Layout from './Layout';
import { ToastContainer} from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";
import UserOrders from './pages/Orders/UserOrders';


function App() {
  return (
    <Router>
	<ToastContainer />
      <Routes>
	    

        
        <Route path="/" element={<LoginPage />} />
        <Route path="/register" element={<Register />} />

        
        <Route /*path=""*/ element={<Layout />}>
          <Route path="welcome" element={<Welcome />} />
          <Route path="add" element={<AddFood />} />
          <Route path="list" element={<ListFood />} />
          <Route path="orders" element={<Orders />} />
          <Route path="home" element={<Home />} />
          <Route path="contactus" element={<ContactUs />} />
          <Route path="explorefood" element={<ExploreFood />} />
          <Route path="food/:id" element={<FoodDetails />} />
		  <Route path="cart" element={<Cart />} />
		  <Route path="placeorder" element={<PlaceOrder />} />
		  <Route path="userorders" element={<UserOrders />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;


