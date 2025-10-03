import { useAuth } from "@/contexts/AuthContext";
import { Navigate, useLocation } from "react-router-dom";

interface ProtectedRouteProps {
  children: React.ReactNode;
  role?: "admin" | "user"; // restrict to allowed roles only
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, role }) => {
  const { user, isLoading, isAuthenticated } = useAuth();
  const location = useLocation();

  // Wait for Firebase to finish checking session
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-fresh flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Checking authentication...</p>
        </div>
      </div>
    );
  }

  // If route requires login but user isn’t logged in
  if (role && !isAuthenticated()) {
    return (
      <Navigate
        to="/login"
        state={{ from: location.pathname }}
        replace
      />
    );
  }

  // If user is logged in but role doesn’t match → block access
  if (role && user?.role !== role) {
    return <Navigate to="/" replace />;
  }

  // Otherwise, let them through
  return <>{children}</>;
};

export default ProtectedRoute;
