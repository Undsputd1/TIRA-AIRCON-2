import { useAuth } from '../contexts/AuthContext';
import { Navigate, useLocation } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  const location = useLocation();
  
  console.log('🔐 ProtectedRoute Check:');
  console.log('User:', user);
  console.log('Current path:', location.pathname);

  // If no user and not already on login page, redirect to login
  if (!user && location.pathname !== '/login' && location.pathname !== '/signup') {
    console.log('🚫 No user - redirecting to login');
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  // If user exists or we're on auth pages, show the content
  console.log('✅ Showing content');
  return children;
};

export default ProtectedRoute;