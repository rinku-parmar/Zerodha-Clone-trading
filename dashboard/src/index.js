import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Route, Routes } from "react-router-dom";
import './index.css';
import Home from './components/Home';
import ProtectedRoute from './utils/protectedRoute';
// import { useEffect } from "react";

// function App() {

//   // useEffect(() => {

//   //   const token = localStorage.getItem("token");

//   //   if (!token) {
//   //     window.location.href = "http://localhost:3000/signup";
//   //   }

//   // }, []);

// }


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
   
    <BrowserRouter>
      <Routes>
        {/* <Route path="/*" element={<Home />} />
         */}
          <Route
          path="/*"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);


