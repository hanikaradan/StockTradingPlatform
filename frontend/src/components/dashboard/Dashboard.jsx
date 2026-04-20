import React from "react";
import { Route, Routes } from "react-router-dom";
import TopBar from "../dashboard/TopBar"
import "./dashboard.css"
import Apps from "../dashboard/Apps";
import Funds from "../dashboard/Funds";
import Holdings from "../dashboard/Holdings";
import Orders from "../dashboard/Orders";
import Positions from "../dashboard/Positions";
import Summary from "../dashboard/Summary";
import WatchList from "../dashboard/WatchList";
import { GeneralContextProvider } from "./GeneralContext";




const Dashboard = () => {
  return (
    <div className="dashboard-container">

    <div className="dashboard-body">
       <GeneralContextProvider>
  <WatchList/>
</GeneralContextProvider>
      <div className="content">
       <Routes>
  <Route index element={<Summary />} />
  <Route path="orders" element={<Orders />} />
  <Route path="holdings" element={<Holdings />} />
  <Route path="positions" element={<Positions />} />
  <Route path="funds" element={<Funds />} />
  <Route path="apps" element={<Apps />} />
</Routes>
      </div>
    </div>
    </div>
 
  );
};

export default Dashboard;
