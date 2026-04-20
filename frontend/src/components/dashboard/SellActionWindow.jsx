import React, { useContext ,useState} from 'react';
import { GeneralContext } from './GeneralContext';
import { Button } from "@mui/material";
import axios from 'axios';

const SellActionWindow = ({uid}) => {

const {closeSellWindow} = useContext(GeneralContext);
const[stockQuantity,setStockQuantity] = useState(1);
const[stockPrice,setStockPrice]= useState(0.0);
const[error,setError]= useState("");



const handleSellClick =async()=>{
  try{
const res= await axios.get("http://localhost:3000/allHoldings");

const stock =  res.data.find((item)=>item.name===uid);

const holdingQty = stock ? stock.qty : 0;

if (stockQuantity>holdingQty){
    setError("Insufficient Stock");
    return;
}
  
  const sellRes = await axios.post("http://localhost:3000/newOrder",{
     name: uid,
    qty: stockQuantity,
    price:  stockPrice,
    mode: "SELL"
});
 window.location.reload(); 
    setError("");
    alert(sellRes.data);
    closeSellWindow();


}catch (err) {
    console.log(err)
    if (err.response) {
      setError(err.response.data);
    } else {
      setError("Server error");

}}}

    const handleCancelClick=()=>{
closeSellWindow();
}
  return (
      <div className="containerc" id="buy-window" draggable="true">
        <div className = "regular-order">
            <div className='inputs'>
<fieldset>
    <legend>Qty.</legend>
    <input type ="number" name="qty" id="qty" value={stockQuantity} onChange={(e)=>setStockQuantity(e.target.value)} />
</fieldset>
<fieldset>
    <legend>Price</legend>
    <input type ="number" name="qty" id="price" step="0.05" value={stockPrice} onChange={(e)=>setStockPrice(e.target.value)}/>
</fieldset>
<br/>

</div>
<div style={{ minHeight: "30px" }}>
  <p style={{ color: "red", margin: 0 }}>
    {error || ""}
  </p>
</div>

    </div>
 <br />
 <br/>
    <div className = "button "><Button variant="contained" onClick={handleSellClick}>Sell</Button>
    <Button variant="outlined" onClick={handleCancelClick}>Cancel</Button>
    </div> 
    </div>
  )
}
export default SellActionWindow