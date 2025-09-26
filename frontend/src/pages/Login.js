import { useState } from "react";
import { loginUser } from "../api/api";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await loginUser(email, password);
      navigate("/dashboard"); // редирект на Dashboard после успешного входа
    } catch (err) {
      setError("❌ Неверные данные. Попробуйте снова.");
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-gradient-to-r from-gray-900 via-black to-gray-800">
      <form
        onSubmit={handleLogin}
        className="bg-white/10 p-8 rounded-2xl shadow-lg w-96 text-white backdrop-blur-md border border-white/20"
      >
        <h2 className="text-3xl font-bold text-center mb-6">🔑 Вход</h2>
        {error && <p className="text-red-400 mb-4">{error}</p>}

        <input
          type="email"
          placeholder="Введите Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-3 mb-4 rounded-xl bg-white/20 text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-blue-400"
        />

        <input
          type="password"
          placeholder="Введите пароль"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-3 mb-6 rounded-xl bg-white/20 text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-blue-400"
        />

        <button className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 py-3 rounded-xl font-bold shadow-lg hover:opacity-90 transition">
          Войти
        </button>

        <p
          onClick={() => navigate("/register")}
          className="mt-4 text-center text-sm text-gray-300 cursor-pointer hover:underline"
        >
          Нет аккаунта? Зарегистрироваться
        </p>
      </form>
    </div>
  );
}
