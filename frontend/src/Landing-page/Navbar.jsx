import React from 'react'
import { Link } from 'react-router-dom';

function Navbar() {
    return ( 
      <nav className="navbar navbar-expand-lg bg-white border-bottom">
    <Link to="/"> <img src="media/images/logo.svg" alt="Zerodha logo"  style={{width:"20%",marginLeft:"80px"}}/>  </Link>

    <button
      className="navbar-toggler"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#navbarSupportedContent"
      aria-controls="navbarSupportedContent"
      aria-expanded="false"
      aria-label="Toggle navigation"
    >
      <span className="navbar-toggler-icon"></span>
    </button>

    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      

      <form className="d-flex p-1" role="search">
       <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        
        <li className="nav-item">
          <a className="nav-link active" aria-current="page" href="#">
            
          </a>
        </li>

        <li className="nav-item">
          <Link className="nav-link active" to="/signup">
            Signup
          </Link>
        </li>

         <li className="nav-item">
         <Link className="nav-link active" to="/about">
            About
          </Link>
        </li>

         <li className="nav-item">
         <Link className="nav-link active" to="/product">
            Product
          </Link>
        </li>
         <li className="nav-item">
         <Link className="nav-link active" to="/pricing">
            Pricing
          </Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link active" to="/support">
            Support
          </Link>
        </li>
      </ul>
      </form>

    </div>
  
</nav>
     );
}

export default Navbar;