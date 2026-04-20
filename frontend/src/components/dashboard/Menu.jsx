import React, {useState} from "react";
import { Link } from "react-router-dom";




const Menu = () => {

const[selectedMenu,setSelectedMenu] = useState(0);
const[isProfileDropdownOpen,setIsProfileDropDownOpen] = useState(false)

const handleMenuClick = (index)=>{
  setSelectedMenu(index)
}

const handleProfileClick = (index)=>{
  setIsProfileDropDownOpen(!isProfileDropdownOpen);
}

const menuClass = "menu";
const activeMenuClass = "menu selected";
return (
    <div className="menu-container">
      <img src="/media/images/log.png" style={{ width: "40px" }} />
      <div className="menus mt-4">
        <ul>
          <li>
            <Link style={{textDecoration:"none"}}
            to="/home/"
            onClick={()=> handleMenuClick(0)}>
            <p className={selectedMenu === 0 ? activeMenuClass : menuClass}>Dashboard</p>
             </Link>
          </li>
         <li>
            <Link style={{textDecoration:"none"}}
            to="/home/orders"
            onClick={()=> handleMenuClick(1)}>
            <p className={selectedMenu === 1 ? activeMenuClass : menuClass}>Orders</p>
             </Link>
          </li>
          <li>
             <Link style={{textDecoration:"none"}}
            to="/home/holdings"
            onClick={()=> handleMenuClick(2)}>
            <p className={selectedMenu === 2 ? activeMenuClass : menuClass}>Holdings</p>
             </Link>
          </li>
          <li>
           <Link style={{textDecoration:"none"}}
            to="/home/positions"
            onClick={()=> handleMenuClick(3)}>
            <p className={selectedMenu === 3 ? activeMenuClass : menuClass}>Positions</p>
             </Link>
          </li>
          <li>
             <Link style={{textDecoration:"none"}}
            to="/home/funds"
            onClick={()=> handleMenuClick(4)}>
            <p className={selectedMenu === 4 ? activeMenuClass : menuClass}>Funds</p>
             </Link>
          </li>
          <li>
             <Link style={{textDecoration:"none"}}
            to="/home/apps"
            onClick={()=> handleMenuClick(5)}>
            <p className={selectedMenu === 5 ? activeMenuClass : menuClass}>Apps</p>
             </Link>
          </li>
        </ul>
        <hr />
        <div className="profile" onClick={handleProfileClick} >
          <div className="avatar">ZU</div>
          <p className="username">USERID</p>
        </div>
      </div>
    </div>
  );
};

export default Menu;
