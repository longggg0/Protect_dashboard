import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; // Import the context hook

const PrivateRoute = () => {
  const { isAuthenticated } = useAuth(); // Get the status from context
  const redirectPath = '/login';
  
  // If the user is NOT authenticated, redirect them to the login page
  if (!isAuthenticated) {
    // Use the `replace` prop to replace the current entry in the history stack,
    // preventing the user from navigating back to the protected route.
    return <Navigate to={redirectPath} replace />;
  }

  // If authenticated, render the nested content (the dashboard/profile page)
  return <Outlet />;
};

export default PrivateRoute;