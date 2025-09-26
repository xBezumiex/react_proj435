import React from "react";
import { Navigate } from "react-router-dom";

// Компонент для защиты приватных страниц
export default function PrivateRoute({ children }) {
  const token = localStorage.getItem("token"); // получаем токен из localStorage
  if (!token) {
    return <Navigate to="/login" />; // если токена нет — редирект на логин
  }
  return children; // если токен есть — показываем содержимое
}
