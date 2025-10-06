import { useState, useEffect } from 'react';
import { 
  fetchDepartments as fetchDepartmentsAPI, 
  addDepartment as addDepartmentAPI, 
  deleteDepartment as deleteDepartmentAPI, 
  getDepartmentById as getDepartmentByIdAPI 
} from '../Api/DepartmentApiService';

export const useDepartments = () => {
  const [departments, setDepartments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const loadDepartments = async () => {
    try {
      setIsLoading(true);
      const data = await fetchDepartmentsAPI();
      setDepartments(data);
    } catch (error) {
      console.error('Error fetching departments:', error);
      alert('Failed to load departments. Please refresh the page.');
    } finally {
      setIsLoading(false);
    }
  };

  const addDepartment = async (name, description) => {
    if (!name.trim() || !description.trim()) {
      alert('Please fill in all fields.');
      return false;
    }
    
    setIsSubmitting(true);
    try {
      await addDepartmentAPI(name, description);
      alert('Department added successfully!');
      await loadDepartments();
      return true;
    } catch (error) {
      alert('Error adding department. Please try again.');
      console.error('Department creation error:', error);
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  const deleteDepartment = async (deptId) => {
    const confirmed = window.confirm('Are you sure you want to delete this department?');
    if (!confirmed) return false;
    
    try {
      await deleteDepartmentAPI(deptId);
      setDepartments(prevDepts => prevDepts.filter(dept => dept._id !== deptId));
      alert('Department deleted successfully!');
      return true;
    } catch (error) {
      console.error('Error deleting department:', error);
      alert('Failed to delete department. Please try again.');
      return false;
    }
  };

  const viewDepartment = async (deptId) => {
    try {
      const data = await getDepartmentByIdAPI(deptId);
      alert(
        `Department Details:\n\n` +
        `Name: ${data.dept_name}\n` +
        `Description: ${data.description}`
      );
    } catch (error) {
      console.error('Error fetching department details:', error);
      alert('Failed to fetch department details.');
    }
  };

  useEffect(() => {
    loadDepartments();
  }, []);

  return {
    departments,
    isLoading,
    isSubmitting,
    addDepartment,
    deleteDepartment,
    viewDepartment,
    refreshDepartments: loadDepartments
  };
};