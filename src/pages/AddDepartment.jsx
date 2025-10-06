import React, { useState, useCallback, useMemo } from 'react';
import PropTypes from 'prop-types';
import './AddDepartment.css';
import { useDepartments } from '../hooks/useDepartments';
import { FormInput, FormTextarea, Button } from '../components/FormComponents';
import DepartmentTable from '../components/DepartmentTable';
import { useAuth } from '../contexts/AuthContext';

const AddDepartment = ({ onNavigate }) => {
  const { logout } = useAuth();
  const [formData, setFormData] = useState({
    departmentName: '',
    description: ''
  });

  const { 
    departments, 
    isLoading, 
    isSubmitting, 
    addDepartment, 
    deleteDepartment, 
    viewDepartment 
  } = useDepartments();

  const resetForm = useCallback(() => {
    setFormData({ departmentName: '', description: '' });
  }, []);

  const handleInputChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }, []);

  const handleFormSubmit = useCallback(async (e) => {
    e.preventDefault();
    try {
      const success = await addDepartment(formData.departmentName, formData.description);
      if (success) {
        resetForm();
      }
    } catch (error) {
      console.error('Error submitting form:', error);
    }
  }, [formData.departmentName, formData.description, addDepartment, resetForm]);

  const handleLogout = useCallback(() => {
    const confirmed = window.confirm('Are you sure you want to logout?');
    if (confirmed) {
      logout();
      onNavigate('login');
    }
  }, [logout, onNavigate]);

  const handleViewDepartment = useCallback((departmentId) => {
    viewDepartment(departmentId);
  }, [viewDepartment]);

  const handleDeleteDepartment = useCallback((departmentId) => {
    const confirmed = window.confirm('Are you sure you want to delete this department?');
    if (confirmed) {
      deleteDepartment(departmentId);
    }
  }, [deleteDepartment]);

  const isFormValid = useMemo(() => {
    return formData.departmentName.trim().length > 0 && 
           formData.description.trim().length > 0;
  }, [formData.departmentName, formData.description]);

  const departmentCount = useMemo(() => departments.length, [departments.length]);

  return (
    <div className="department-container">
      <div className="department-card">
        <div className="department-header">
          <h2 className="department-title">Department Management</h2>
          <Button onClick={handleLogout} className="logout-button">
            Logout
          </Button>
        </div>
        <p className="department-subtitle">Create a new department</p>
        
        <form onSubmit={handleFormSubmit} className="department-form">
          <FormInput
            label="Department Name"
            name="departmentName"
            placeholder="Enter Department Name"
            value={formData.departmentName}
            onChange={handleInputChange}
            required
          />
          
          <FormTextarea
            label="Description"
            name="description"
            placeholder="Enter Department Description"
            value={formData.description}
            onChange={handleInputChange}
            required
          />

          <Button 
            type="submit"
            loading={isSubmitting}
            disabled={isSubmitting || !isFormValid}
          >
            Add Department
          </Button>
        </form>

        <div className="departments-table-section">
          <h3 className="table-title">Departments List ({departmentCount})</h3>
          <DepartmentTable
            departments={departments}
            isLoading={isLoading}
            onViewDepartment={handleViewDepartment}
            onDeleteDepartment={handleDeleteDepartment}
          />
        </div>
      </div>
    </div>
  );
};

AddDepartment.propTypes = {
  onNavigate: PropTypes.func.isRequired
};

export default AddDepartment