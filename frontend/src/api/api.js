import axios from "axios";

const API_URL = "http://127.0.0.1:8000/api/";

// -------------------- Аутентификация --------------------
export const registerUser = async (email, password) => {
  const response = await axios.post(`${API_URL}register/`, { email, password });
  return response.data;
};

export const loginUser = async (email, password) => {
  const response = await axios.post(`${API_URL}login/`, { username: email, password });
  localStorage.setItem("token", response.data.access); // сохраняем токен
  localStorage.setItem("userEmail", email); // сохраняем email для отображения
  return response.data;
};

export const getCurrentUser = async () => {
  const token = localStorage.getItem("token");
  if (!token) throw new Error("Нет токена, войдите снова");
  const response = await axios.get(`${API_URL}users/me/`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};

export const changePassword = async (newPassword) => {
  const token = localStorage.getItem("token");
  if (!token) throw new Error("Нет токена, войдите снова");
  const response = await axios.post(
    `${API_URL}users/change-password/`,
    { new_password: newPassword },
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return response.data;
};

// -------------------- Заметки --------------------
export const getNotes = async () => {
  const token = localStorage.getItem("token");
  if (!token) throw new Error("Нет токена, войдите снова");
  const response = await axios.get(`${API_URL}notes/`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};

export const createNote = async (title, content) => {
  const token = localStorage.getItem("token");
  if (!token) throw new Error("Нет токена, войдите снова");
  const response = await axios.post(
    `${API_URL}notes/`,
    { title, content },
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return response.data;
};

export const updateNote = async (id, title, content) => {
  const token = localStorage.getItem("token");
  if (!token) throw new Error("Нет токена, войдите снова");
  const response = await axios.put(
    `${API_URL}notes/${id}/`,
    { title, content },
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return response.data;
};

export const deleteNote = async (id) => {
  const token = localStorage.getItem("token");
  if (!token) throw new Error("Нет токена, войдите снова");
  const response = await axios.delete(`${API_URL}notes/${id}/`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};

// -------------------- Выход --------------------
export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("userEmail");
};
