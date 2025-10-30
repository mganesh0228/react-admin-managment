import React from "react";
import { Navigate } from "react-router-dom";

/**
 * ProtectedRoute: Wrap routes that require authentication.
 * Props:
 *  - children: ReactNode
 *  - requireAdmin?: boolean  (if true, checks admin role)
 *
 * For now this uses a stubbed auth check. We'll wire to authSlice + Firebase later.
 */
const ProtectedRoute: React.FC<{ children: React.ReactNode; requireAdmin?: boolean }> = ({
  children,
  requireAdmin = false,
}) => {
  // TODO: replace stubs with real auth selectors (from Redux or useAuth hook)
  const isAuthenticated = false;
  const isAdmin = false;

  if (!isAuthenticated) {
    // redirect to dashboard page which will show login prompt / redirect to Firebase
    return <Navigate to="/dashboard" replace />;
  }

  if (requireAdmin && !isAdmin) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
