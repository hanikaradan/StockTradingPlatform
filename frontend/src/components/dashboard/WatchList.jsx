import React ,{useContext} from "react";
import { useState } from "react";
import { watchlist } from "../../data/data";
import {Tooltip, Grow} from  '@mui/material'
import KeyboardArrowDown from '@mui/icons-material/KeyboardArrowDown';
import  KeyboardArrowUp from '@mui/icons-material/KeyboardArrowUp';
import BarChartOutlined from '@mui/icons-material/BarChartOutlined';
import MoreHoriz from '@mui/icons-material/MoreHoriz';
import { GeneralContext } from "./GeneralContext";

const WatchList = () => {
 
  return (
    <div className="watchlist-container">
      <div className="search-container">
        <input
          type="text"
          name="search"
          id="search"
          placeholder="Search eg:infy, bse, nifty fut weekly, gold mcx"
          className="search"
        />
        <span className="counts">{watchlist.length}/50</span>
      </div>

      <ul className="list" >
      {watchlist.map((stock,index) =>{
        return(
        <WatchListItem stock={stock} key={index} />
        )
      })}  
      </ul>
    </div>
  );
};

export default WatchList;


const WatchListItem = ({stock}) =>{
 const [showWatchList,setshowWatchList]=useState(false);

const handleMouseEnter = () =>{
  setshowWatchList(true);
}

const handleMouseLeave = () =>{
  setshowWatchList(false);
}

return(
  <li onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
    <div className="item">
      <p className={stock.isDown ? "down" : "up"}>{stock.name}</p>
      <div className="item-info">
        <span className="percent">{stock.percent}</span>
        {stock.isDown ? (
          <KeyboardArrowDown className ="down"/>
        ) : (<KeyboardArrowUp className = "up"/>)}
        <span className="price">{stock.price}</span>
      </div>    
    </div>
    {showWatchList && <WatchListActions uid={stock.name}price={stock.price}/>}
  </li>
)
}

const WatchListActions  = ({uid,price,stock}) =>{
   const { openBuyWindow } = useContext(GeneralContext);
   const {openSellWindow} = useContext(GeneralContext);
  
  return(
<span className="actions">
  <span>
<Tooltip title = "Buy"
placement="top"
arrow
slots={{transition:Grow}}>
<button className="buy" onClick={()=> openBuyWindow(uid,price)}>B</button>
</Tooltip>

<Tooltip title = "Sell"
placement="top"
arrow
slots={{transition:Grow}}>
<button className="sell"onClick={()=> openSellWindow(uid)}>S</button>
</Tooltip>

<Tooltip title = "Analytics (A)"
placement="top"
arrow
slots={{transition:Grow}}>
<button className="action"><BarChartOutlined className="icon"/></button>
</Tooltip>

<Tooltip title = "More"
placement="top"
arrow
slots={{transition:Grow}}>
<button className="action"><MoreHoriz className="icon"/></button></Tooltip>
</span>
</span>
  )
}
