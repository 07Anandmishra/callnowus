import React from 'react';
import { Box } from '@mui/material';
import Header from './Components/CommonComp/Header';
import HomePage from './Components/HomePage';
import Footer from './Components/CommonComp/Footer';
import { Route, Routes, useLocation } from 'react-router-dom';
import AcRepairServices from './Components/Services';
import VMRepairExpert from './Components/ServiceProvider';
import ACInstallationAdvanceCleaning from './Components/ServiceDetailes';
import Login from './Components/Auth/Login';
import SimpleRegisterForm from './Components/Auth/Register';
import FreeListing from './Components/FreeListing';
import ForgotPassword from './Components/Auth/ForgotPassword';
import DashboardPanel from './Components/DashboardPanel';
import AdminDashboard from './Components/Admin/AdminDashboard';
import { AuthProvider } from './Context/AuthContext';
import PrivateRoute from '../src/Routes/PrivateRoute'
import ProviderDashboard from './Components/Provider/ProviderDashboard';
import AddCategory from './Components/Admin/Category/AddCategory';
import CategoryList from './Components/Admin/Category/CategoryList';
import Catelist from './Components/Catelist';

const App = () => {
  const location = useLocation();
  const isLoginPage = location.pathname === '/login';
  const isRegisterPage = location.pathname === '/register';
  const isForgotPage = location.pathname === '/forgot-password';
  const isUserPanel = location.pathname.startsWith('/user-panel');
  const isAdminPanel = location.pathname.startsWith('/admin-panel');
  const isProviderPanel = location.pathname.startsWith('/provider-panel');
  const shouldHideHeaderFooter = isLoginPage || isRegisterPage || isForgotPage || isUserPanel || isAdminPanel || isProviderPanel;

  return (
    <AuthProvider>
      {!shouldHideHeaderFooter && <Header />}
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/services/:categoryId' element={<AcRepairServices />} />
        <Route path='/service-provider' element={<VMRepairExpert />} />
        <Route path='/login' element={<Login />} />
        <Route path='/forgot-password' element={<ForgotPassword />} />
        <Route path='/freelisting' element={<FreeListing />} />
        <Route path='/service-detailes' element={<ACInstallationAdvanceCleaning />} />
        <Route path='/register' element={<SimpleRegisterForm />} />
         <Route path='/category' element={ <Catelist />} />
        
        {/* User Panel Routes */}
        <Route path='/user-panel/*' element={
          <PrivateRoute>
            <DashboardPanel />
          </PrivateRoute>
        } />

        
        
        {/* Admin Panel Routes */}
        <Route path='/admin-panel/*' element={
          <PrivateRoute>
            <AdminDashboard />
          </PrivateRoute>
        } />
        
        {/* Provider Panel Routes */}
        <Route path='/provider-panel/*' element={
          <PrivateRoute>
            <ProviderDashboard /> 
          </PrivateRoute>
        } />
        
        {/* Add Category - This should be nested under admin-panel, not separate */}
        {/* Move this to AdminDashboard component instead */}
        
      </Routes>
      {!shouldHideHeaderFooter && <Footer />}
    </AuthProvider>
  );
};

export default App;