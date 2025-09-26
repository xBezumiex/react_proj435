import { useEffect, useState } from "react";
import { getCurrentUser, logout, changePassword } from "../api/api";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const data = await getCurrentUser();
      setUser(data);
    } catch {
      logout();
      navigate("/login");
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const goDashboard = () => {
    navigate("/dashboard");
  };

  const handleChangePassword = async () => {
    try {
      await changePassword(newPassword);
      setMessage("✅ Пароль успешно изменён.");
      setNewPassword("");
    } catch {
      setMessage("❌ Ошибка при смене пароля.");
    }
  };

  if (!user) return <p className="text-center mt-10 text-white">Загрузка...</p>;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-gray-900 via-black to-gray-800 text-white">
      <div className="bg-white/10 p-8 rounded-2xl shadow-lg w-96 text-center backdrop-blur-md border border-white/20">
        <h2 className="text-3xl font-bold mb-6">👤 Мой профиль</h2>
        <p className="mb-3"><span className="font-bold">ID:</span> {user.id}</p>
        <p className="mb-3"><span className="font-bold">Email:</span> {user.email || "Не указано"}</p>

        <input
          type="password"
          placeholder="Новый пароль"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          className="w-full p-3 mb-2 rounded-xl bg-white/20 text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          onClick={handleChangePassword}
          className="w-full bg-gradient-to-r from-green-500 to-emerald-600 py-2 rounded-xl font-bold mb-2 hover:opacity-90 transition"
        >
          🔑 Сменить пароль
        </button>

        {message && <p className="text-sm mb-4">{message}</p>}

        <div className="flex justify-between mt-6">
          <button onClick={goDashboard} className="bg-purple-500 px-4 py-2 rounded-lg hover:bg-purple-600 transition">🏠 Назад</button>
          <button onClick={handleLogout} className="bg-red-500 px-4 py-2 rounded-lg hover:bg-red-600 transition">🚪 Выйти</button>
        </div>
      </div>
    </div>
  );
}
