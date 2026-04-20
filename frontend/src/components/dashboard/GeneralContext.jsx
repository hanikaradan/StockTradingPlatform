import React, {useState} from 'react'
import BuyActionWindow from './BuyActionWindow'
import SellActionWindow from './SellActionWindow'

export const GeneralContext = React.createContext({
    openBuyWindow:(uid,price)=>{},
    openSellWindow:(uid)=>{},
    closeBuyWindow:()=>{},
    closeSellWindow:()=>{},
});


export const GeneralContextProvider = (props)=>{
    const[isbuyWindowOpen,setIsBuyWindowOpen] = useState(false);
    const[selectedStockUID,setSelectedStockUID] = useState("");
    const[isSellWindowOpen,setIsSellWindowOpen] = useState(false);
const[selectedStockPrice,setSelectedStockPrice] = useState(0)

const handleOpenSellWindow =(uid)=>{
    setIsSellWindowOpen(true);
    setSelectedStockUID(uid)
}


const handleOpenBuyWindow =(uid,price) =>{
    setIsBuyWindowOpen(true);
    setSelectedStockPrice(price)
    setSelectedStockUID(uid);
}

const handleCloseBuyWindow = () =>{
    setIsBuyWindowOpen(false);
    setSelectedStockUID("");
};

const handleCloseSellWindow = () =>{
    setIsSellWindowOpen(false);
    setSelectedStockUID("");
};


return(
    <GeneralContext.Provider
    value={{
        openBuyWindow:handleOpenBuyWindow,
        closeBuyWindow:handleCloseBuyWindow,
        openSellWindow:handleOpenSellWindow,
        closeSellWindow:handleCloseSellWindow
    }}>
        {props.children}
        {isbuyWindowOpen &&<BuyActionWindow uid={selectedStockUID} price={selectedStockPrice}/>}
        {isSellWindowOpen &&<SellActionWindow uid={selectedStockUID}/>}
    </GeneralContext.Provider>
)

}
