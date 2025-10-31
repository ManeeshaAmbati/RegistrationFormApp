import React from 'react';
import { Link } from 'react-router-dom';
import {logo} from '../../assets/images/logo';
import '../../assets/css/Sidebar.css';

function Sidebar() {
  return (
	<div className="border-end bg-white" id="sidebar-wrapper">
	               <div className="sidebar-heading border-bottom bg-light"><img src={logo.fooddeliveryboy} height={54} width={54}/></div>
	               <div className="list-group list-group-flush">
	                   <Link className="list-group-item list-group-item-action list-group-item-light p-3" to="/add"><i class="bi bi-plus-circle"></i> Add Food</Link>
	                   <Link className="list-group-item list-group-item-action list-group-item-light p-3" to="/list"><i class="bi bi-list-ul"></i> List Food</Link>
	                   <Link className="list-group-item list-group-item-action list-group-item-light p-3" to="/userorders"><i class="bi bi-cart2"></i> User Orders</Link>
	               </div>
	           </div>
  );
}

export default Sidebar;
