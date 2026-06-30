import API from "./axios";

export const registerUser = async (userData) => {
  const res = await API.post("/auth/register", userData);
  return res.data;
};

export const loginUser = async ({ role, email, password }) => {
  const res = await API.post(`/auth/${role}/login`, {
    email,
    password,
  });

  return res.data;
};