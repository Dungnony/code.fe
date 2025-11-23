import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthLayout from '../components/Layout/AuthLayout';
import LoginForm from '../components/Auth/LoginForm';
import { authMiddleware } from '../middleware/authMiddleware';

const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Redirect to dashboard if already authenticated
    if (authMiddleware.isAuthenticated()) {
      navigate('/', { replace: true });
    } else {
      setLoading(false);
    }
  }, [navigate]);

  if (loading) {
    return <div className="route-loading">Đang kiểm tra...</div>;
  }

  return (
    <AuthLayout>
      <LoginForm />
    </AuthLayout>
  );
};

export default LoginPage;
