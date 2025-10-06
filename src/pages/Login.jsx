import React, { useState, useCallback, useMemo } from "react";
import PropTypes from 'prop-types';
import "./Login.css";
import { loginUser } from '../Api/LoginApiService';
import { useAuth } from '../contexts/AuthContext';
import { FormInput, Button } from '../components/FormComponents';

const Login = ({ onNavigate }) => {
  const { login } = useAuth();
  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (message) setMessage("");
  }, [message]);

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage("");
    
    try {
      const data = await loginUser(form.email, form.password);

      if (data.token) {
        login(data.token, { email: form.email });
        setMessage("Login successful!");
        setTimeout(() => onNavigate('add-department'), 1000);
      } else {
        setMessage(data.message || "Invalid credentials");
      }
    } catch (err) {
      setMessage("Error: " + (err.message || "Login failed"));
    } finally {
      setIsLoading(false);
    }
  }, [form.email, form.password, onNavigate]);

  const handleNavigateToRegister = useCallback(() => {
    onNavigate('register');
  }, [onNavigate]);

  const isFormValid = useMemo(() => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(form.email) && form.password.length >= 6;
  }, [form.email, form.password]);

  const messageClassName = useMemo(() => {
    if (!message) return '';
    return message.includes('successful') ? 'auth-message success' : 'auth-message error';
  }, [message]);

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="auth-title">Welcome Back</h2>
        <p className="auth-subtitle">Login to your account</p>

        <form onSubmit={handleSubmit} className="auth-form">
          <FormInput
            label="Email Address"
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            required
            className="input-field"
          />
          
          <FormInput
            label="Password"
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
            className="input-field"
          />
          
          <Button 
            type="submit" 
            className="auth-button"
            loading={isLoading}
            disabled={!isFormValid || isLoading}
          >
            Login
          </Button>
        </form>

        {message && <p className={messageClassName}>{message}</p>}

        <div className="auth-footer">
          <span>Don't have an account? </span>
          <button 
            onClick={handleNavigateToRegister}
            className="link-button"
            type="button"
            disabled={isLoading}
          >
            Register
          </button>
        </div>
      </div>
    </div>
  );
};

Login.propTypes = {
  onNavigate: PropTypes.func.isRequired
};

export default Login;