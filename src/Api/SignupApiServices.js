import axios from 'axios';

const signupUser = async (name, email, password) => {
  try {
    const response = await axios.post("https://employee-react.onrender.com/emp/register", {
      name,
      email,
      password
    });
    console.log(response);
    return response;
  } catch (error) {
    console.error('Signup API Error:', error);
    throw error;
  }
};

export { signupUser };
