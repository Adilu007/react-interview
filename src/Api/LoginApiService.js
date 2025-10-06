const loginUser = async (email, password) => {
  try {
    const res = await fetch("https://employee-react.onrender.com/emp/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    return data;
  } catch (error) {
    throw new Error("Login failed: " + error.message);
  }
};

export { loginUser };