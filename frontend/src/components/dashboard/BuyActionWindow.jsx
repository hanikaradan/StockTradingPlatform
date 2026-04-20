import React ,{useState,useContext} from 'react';
import { Button } from '@mui/material';
import { GeneralContext } from './GeneralContext';
import  "./BuyActionWindow.css";
import axios from "axios";

const BuyActionWindow= ({uid,price}) => {
const {closeBuyWindow} = useContext(GeneralContext);

const[stockQuantity,setStockQuantity] = useState(1);
const[stockPrice,setStockPrice]= useState(0);
const marginRequired = price * stockQuantity;

const handleBuyClick =()=>{
axios.post("http://localhost:3000/newOrder",{
     name: uid,
    qty: stockQuantity,
    price:  stockPrice,
    mode: "BUY"
});
 window.location.reload(); 
closeBuyWindow("");

}

const handleCancelClick=()=>{
closeBuyWindow();
}

  return (
    <div className="containerc" id="buy-window" draggable="true">
        <div className = "regular-order">
            <div className='inputs'>
<fieldset>
    <legend>Qty.</legend>
    <input type ="number" name="qty" id="qty" value={stockQuantity} onChange={(e)=>setStockQuantity(e.target.value)}/>
</fieldset>
<fieldset>
    <legend>Price</legend>
    <input type ="number" name="qty" id="price" step="0.05"value={stockPrice} onChange={(e)=>setStockPrice(e.target.value)} />
</fieldset>
<br/>
</div>
    </div>
 <span>Margin required ₹{marginRequired.toFixed(2)}</span>
 <br />
 <br/>
    <div className = "button "><Button variant="contained"onClick={handleBuyClick}>BUY</Button>
   
    <Button variant="outlined" onClick={handleCancelClick}>Cancel</Button>
    </div> 
    </div>
    
  )
}

export default BuyActionWindow
