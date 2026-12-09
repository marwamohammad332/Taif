import React from 'react'
import { Navigate, useLocation } from 'react-router';

export default function ProtectedOrder({ children }) {
    const location = useLocation();
    
    if (!location.state?.orderSuccess) {
    return <Navigate to="/Checkout" replace />;
  }

  return children;
}
