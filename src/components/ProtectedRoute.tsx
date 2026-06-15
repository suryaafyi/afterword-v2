import { Navigate, Outlet } from 'react-router';
import { useAuth } from '../contexts/AuthContext';

export function ProtectedRoute() {
  const { session, loading } = useAuth();

  if (loading) {
    return (
      <div className="w-full h-full bg-night flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-canvas/30 border-t-canvas rounded-full animate-spin" />
      </div>
    );
  }

  if (!session) {
    return <Navigate to="/welcome" replace />;
  }

  return <Outlet />;
}
