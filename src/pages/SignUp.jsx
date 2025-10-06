import React, { useState, useCallback, useMemo } from 'react';
import PropTypes from 'prop-types';
import './SignUp.css';
import { signupUser } from '../Api/SignupApiServices';
import { FormInput, Button } from '../components/FormComponents';
import { useAuth } from '../contexts/AuthContext';

const SignUp = ({ onNavigate }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  const resetForm = useCallback(() => {
    setFormData({ name: "", email: "", password: "" });
    setMessage("");
  }, []);

  const handleInputChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (message) setMessage("");
  }, [message]);

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage("");
    
    try {
      const response = await signupUser(formData.name, formData.email, formData.password);
      console.log('Signup successful:', response);
      
      setMessage('Account created successfully! Redirecting to login...');
      resetForm();
      setTimeout(() => onNavigate('login'), 2000);
    } catch (error) {
      const errorMessage = error.response?.data?.message || error.message || 'Error creating account. Please try again.';
      setMessage(errorMessage);
      console.error('Signup error:', error);
    } finally {
      setIsSubmitting(false);
    }
  }, [formData.name, formData.email, formData.password, resetForm, onNavigate]);

  const handleNavigateToLogin = useCallback(() => {
    onNavigate('login');
  }, [onNavigate]);

  const isFormValid = useMemo(() => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return formData.name.trim().length >= 2 && 
           emailRegex.test(formData.email) && 
           formData.password.length >= 6;
  }, [formData.name, formData.email, formData.password]);

  const messageClassName = useMemo(() => {
    if (!message) return '';
    return message.includes('successfully') ? 'auth-message success' : 'auth-message error';
  }, [message]);

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="auth-title">Create Your Account</h2>
        <p className="auth-subtitle">Join us and start your journey</p>
        
        <form onSubmit={handleSubmit} className="auth-form">
          <FormInput
            label="Full Name"
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleInputChange}
            required
            className="input-field"
          />

          <FormInput
            label="Email Address"
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleInputChange}
            required
            className="input-field"
          />

          <FormInput
            label="Password"
            type="password"
            name="password"
            placeholder="Password (min 6 characters)"
            value={formData.password}
            onChange={handleInputChange}
            required
            className="input-field"
          />

          <Button
            type="submit"
            className="auth-button"
            loading={isSubmitting}
            disabled={!isFormValid || isSubmitting}
          >
            Sign Up
          </Button>
        </form>

        {message && <p className={messageClassName}>{message}</p>}

        <div className="auth-footer">
          <span>Already have an account? </span>
          <button 
            onClick={handleNavigateToLogin}
            className="link-button"
            type="button"
            disabled={isSubmitting}
          >
            Sign In
          </button>
        </div>
      </div>
    </div>
  );
};

SignUp.propTypes = {
  onNavigate: PropTypes.func.isRequired
};

export default SignUp
