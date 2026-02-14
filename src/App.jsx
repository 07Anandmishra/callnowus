import React, { useState } from 'react';
import { Box } from '@mui/material';
import Header from './Components/CommonComp/Header';
import HomePage from './Components/HomePage';
import Footer from './Components/CommonComp/Footer';
import { Route, Router, Routes,useLocation  } from 'react-router-dom';
import AcRepairServices from './Components/Services';
import VMRepairExpert from './Components/ServiceProvider';
import ACInstallationAdvanceCleaning from './Components/ServiceDetailes';
import Login from './Components/Auth/Login'
import SimpleRegisterForm from './Components/Auth/Register';
import FreeListing from './Components/FreeListing';
import ForgotPassword from './Components/Auth/ForgotPassword';
import DashboardPanel from './Components/DashboardPanel';

const App = () => {
    const location = useLocation();
  const isLoginPage = location.pathname === '/login';
  const isRegisterPage=location.pathname==='/register';
  const isForgotPage=location.pathname==='/forgot-password';
    const isuserPanel=location.pathname==='/user-panel'
   const shouldHideHeaderFooter = isLoginPage || isRegisterPage || isForgotPage || isuserPanel;
  return (
    <>
      {!shouldHideHeaderFooter && <Header />}
      <Routes>
        <Route path='/' element={<HomePage />} />
         <Route path='/services' element={<AcRepairServices />} />
         <Route path='/service-provider' element={<VMRepairExpert />} />
         <Route path='/login' element={<Login />} />
         <Route path='/forgot-password' element={<ForgotPassword />} />
          <Route path='/freelisting' element={<FreeListing />} />
          <Route path='/service-detailes' element={<ACInstallationAdvanceCleaning />} />
          <Route path='/register' element={<SimpleRegisterForm />} />
          <Route path='/user-panel' element={<DashboardPanel />} />
          
      </Routes>
       {!shouldHideHeaderFooter  && <Footer />}
    </>
  );
};

export default App;