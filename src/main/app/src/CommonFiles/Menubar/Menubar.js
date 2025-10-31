import React from 'react';
import { useNavigate  } from 'react-router-dom';

function Menubar({toggleSidebar}) {
	const navigate = useNavigate();

			
			const handleLogout = () => {
			  
				navigate("/"); 
			};

  return (
	<nav className="navbar navbar-expand-lg navbar-light bg-light border-bottom">
          <div className="container-fluid">
              <button className="btn btn-outline-danger" id="sidebarToggle" onClick={toggleSidebar}><i class="bi bi-list"></i></button>
          </div>
		  <button 
		  	className="btn btn-outline-danger ms-3"
		  	onClick={handleLogout}
			style={{ marginRight: "25px" }}
		    >
		  	Logout
		    </button>
     </nav>
	
	 
  );
}

export default Menubar;


