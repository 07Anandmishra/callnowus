import { Navigate } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";
import { CircularProgress, Box } from "@mui/material";
import Cookies from 'js-cookie';

const PrivateRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  
  // Debug logging
  console.log('PrivateRoute - isAuthenticated:', isAuthenticated, 'loading:', loading);
  console.log('Token exists:', !!Cookies.get('auth_token'));
  
  if (loading) {
    return (
      <Box sx={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh' 
      }}>
        <CircularProgress />
      </Box>
    );
  }
  
  // Store the attempted URL for redirect after login
  const currentLocation = window.location.pathname;
  
  if (!isAuthenticated) {
    // Don't redirect to login if already on login page
    if (currentLocation === '/login') {
      return children;
    }
    console.log('Redirecting to login from:', currentLocation);
    return <Navigate to="/login" state={{ from: currentLocation }} replace />;
  }
  
  return children;
};

export default PrivateRoute;