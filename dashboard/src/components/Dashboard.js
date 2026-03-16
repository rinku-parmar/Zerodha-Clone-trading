import React from 'react';
import { Route, Routes } from "react-router-dom";
import Summary from './Summary';
import Orders from './Orders';
import Holdings from './Holdings';
import Positions from './Positions';
import Funds from './Funds';
import Apps from './Apps';
import WatchList from './WatchList';
import { GeneralContextProvider } from './GeneralContext';
import ProtectedRoute from "../utils/protectedRoute";
function Dashboard() {
    return (
        <div className="dashboard-container">
            <GeneralContextProvider>
                <WatchList />
            </GeneralContextProvider>

            <div className='content'>
                <Routes>
                    <Route exact path="/" element={<Summary />} />

                    <Route path="/orders" element={
                        <ProtectedRoute>
                            <Orders />
                        </ProtectedRoute>
                    } />
                    <Route path="/holdings" element={
                        <ProtectedRoute><Holdings /></ProtectedRoute>
                    } />
                    <Route path="/positions" element={
                        <ProtectedRoute><Positions /></ProtectedRoute>
                    } />
                    <Route path="/funds" element={
                        <ProtectedRoute><Funds /></ProtectedRoute>
                    } />
                    <Route path="/apps" element={
                        <ProtectedRoute><Apps /></ProtectedRoute>
                    } />
                </Routes>
            </div>
        </div>


    );
}

export default Dashboard;