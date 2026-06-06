import React from 'react';
import { Navigate } from 'react-router-dom';
import { isLoggedIn, isVendorLoggedIn, isAdminLoggedIn } from '../utils/sessionManager';

export const UserRoute = ({ children }) => {
  return isLoggedIn() ? children : <Navigate to="/login" replace />;
};

export const VendorRoute = ({ children }) => {
  return isVendorLoggedIn() ? children : <Navigate to="/v_login" replace />;
};

export const AdminRoute = ({ children }) => {
  return isAdminLoggedIn() ? children : <Navigate to="/admin/login" replace />;
};
