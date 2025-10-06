import axios from 'axios';

const getAuthToken = () => {
  return localStorage.getItem('token');
};

const fetchDepartments = async () => {
  try {
    const token = getAuthToken();
    const response = await axios.get('https://employee-react.onrender.com/emp/departments', {
      headers: {
        "Authorization": token
      }
    });
    return response.data;
  } catch (error) {
    throw new Error("Error fetching departments: " + error.message);
  }
};

const addDepartment = async (dept_name, description) => {
  try {
    const token = getAuthToken();
    const response = await axios.post(
      "https://employee-react.onrender.com/emp/add-department",
      {
        dept_name: dept_name,
        description: description,
      },
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: token,
        },
      }
    );
    return response.data;
  } catch (error) {
    throw new Error("Error adding department: " + error.message);
  }
};

const deleteDepartment = async (deptId) => {
  try {
    const token = getAuthToken();
    const response = await axios.delete(
      `https://employee-react.onrender.com/emp/delete-department/${deptId}`,
      {
        headers: {
          "Authorization": token
        }
      }
    );
    return response.data;
  } catch (error) {
    throw new Error("Error deleting department: " + error.message);
  }
};

const getDepartmentById = async (deptId) => {
  try {
    const token = getAuthToken();
    const response = await axios.get(
      `https://employee-react.onrender.com/emp/department/${deptId}`,
      {
        headers: {
          "Authorization": token
        }
      }
    );
    return response.data;
  } catch (error) {
    throw new Error("Error fetching department by ID: " + error.message);
  }
};

export { 
  fetchDepartments, 
  addDepartment, 
  deleteDepartment, 
  getDepartmentById 
};