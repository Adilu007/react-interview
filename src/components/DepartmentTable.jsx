import React, { memo, useCallback } from 'react';
import PropTypes from 'prop-types';
import { ActionButton } from './FormComponents';

const DepartmentTable = memo(({ 
  departments, 
  isLoading, 
  onViewDepartment, 
  onDeleteDepartment 
}) => {
  // Memoized event handlers to prevent unnecessary re-renders
  const handleViewClick = useCallback((departmentId) => {
    onViewDepartment(departmentId);
  }, [onViewDepartment]);

  const handleDeleteClick = useCallback((departmentId) => {
    onDeleteDepartment(departmentId);
  }, [onDeleteDepartment]);

  // Early returns for loading and empty states
  if (isLoading) {
    return <div className="loading-message">Loading departments...</div>;
  }

  if (departments.length === 0) {
    return (
      <div className="empty-message">
        No departments found. Add your first department above.
      </div>
    );
  }

  return (
    <div className="table-container">
      <table className="departments-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Department Name</th>
            <th>Description</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {departments.map((department, index) => (
            <DepartmentTableRow
              key={department._id}
              department={department}
              index={index}
              onViewClick={handleViewClick}
              onDeleteClick={handleDeleteClick}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
});

// Separate row component for better performance
const DepartmentTableRow = memo(({ 
  department, 
  index, 
  onViewClick, 
  onDeleteClick 
}) => (
  <tr>
    <td>{index + 1}</td>
    <td>{department.dept_name}</td>
    <td className="description-cell">{department.description}</td>
    <td className="actions-cell">
      <ActionButton 
        onClick={() => onViewClick(department._id)}
        variant="primary"
      >
        View
      </ActionButton>
      <ActionButton 
        onClick={() => onDeleteClick(department._id)}
        variant="danger"
      >
        Delete
      </ActionButton>
    </td>
  </tr>
));

// PropTypes validation
DepartmentTable.propTypes = {
  departments: PropTypes.arrayOf(PropTypes.shape({
    _id: PropTypes.string.isRequired,
    dept_name: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired
  })).isRequired,
  isLoading: PropTypes.bool.isRequired,
  onViewDepartment: PropTypes.func.isRequired,
  onDeleteDepartment: PropTypes.func.isRequired
};

DepartmentTableRow.propTypes = {
  department: PropTypes.shape({
    _id: PropTypes.string.isRequired,
    dept_name: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired
  }).isRequired,
  index: PropTypes.number.isRequired,
  onViewClick: PropTypes.func.isRequired,
  onDeleteClick: PropTypes.func.isRequired
};

// Display names for debugging
DepartmentTable.displayName = 'DepartmentTable';
DepartmentTableRow.displayName = 'DepartmentTableRow';

export default DepartmentTable;