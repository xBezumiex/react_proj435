import { useEffect, useState } from "react";
import { getNotes, createNote, updateNote, deleteNote, logout } from "../api/api";
import { useNavigate, Link } from "react-router-dom";

export default function Dashboard() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editId, setEditId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    loadNotes();
  }, []);

  const loadNotes = async () => {
    try {
      const data = await getNotes();
      setNotes(data);
    } catch (error) {
      console.error(error);
      alert("❌ Ошибка при загрузке заметок. Возможно, вы не авторизованы.");
      logout();
      navigate("/login");
    }
  };

  const handleAddOrUpdate = async (e) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      alert("❌ Пожалуйста, заполните заголовок и содержимое заметки.");
      return;
    }

    try {
      if (editId) {
        await updateNote(editId, title, content);
        setEditId(null);
      } else {
        await createNote(title, content);
      }
      setTitle("");
      setContent("");
      loadNotes();
    } catch (error) {
      console.error(error);
      alert("❌ Ошибка при добавлении или обновлении заметки.");
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteNote(id);
      loadNotes();
    } catch (error) {
      console.error(error);
      alert("❌ Ошибка при удалении заметки.");
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-gray-900 via-black to-gray-800 text-white p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">📒 Мои Заметки</h1>
        <div className="flex gap-4">
          <Link
            to="/profile"
            className="bg-purple-500 px-4 py-2 rounded-lg hover:bg-purple-600 transition"
          >
            👤 Профиль
          </Link>
          <button
            onClick={handleLogout}
            className="bg-red-500 px-4 py-2 rounded-lg hover:bg-red-600 transition"
          >
            🚪 Выйти
          </button>
        </div>
      </div>

      {/* Форма добавления */}
      <form
        onSubmit={handleAddOrUpdate}
        className="bg-white/10 p-6 rounded-xl mb-8 backdrop-blur-md border border-white/20"
      >
        <input
          type="text"
          placeholder="Заголовок"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full p-3 mb-4 rounded-lg bg-white/20 text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-green-400"
        />
        <textarea
          placeholder="Содержимое..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full p-3 mb-4 rounded-lg bg-white/20 text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-green-400"
        />
        <button className="bg-gradient-to-r from-green-500 to-emerald-600 py-2 px-6 rounded-lg font-bold shadow-md hover:opacity-90 transition">
          {editId ? "✏️ Обновить" : "➕ Добавить"}
        </button>
      </form>

      {/* Список заметок */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {notes.map((note) => (
          <div
            key={note.id}
            className="bg-white/10 p-5 rounded-xl backdrop-blur-md border border-white/20 shadow-lg"
          >
            <h3 className="text-xl font-bold mb-2">{note.title}</h3>
            <p className="text-gray-300 mb-4">{note.content}</p>
            <div className="flex gap-3">
              <button
                onClick={() => {
                  setEditId(note.id);
                  setTitle(note.title);
                  setContent(note.content);
                }}
                className="bg-blue-500 px-3 py-1 rounded-lg hover:bg-blue-600 transition"
              >
                ✏️ Редактировать
              </button>
              <button
                onClick={() => handleDelete(note.id)}
                className="bg-red-500 px-3 py-1 rounded-lg hover:bg-red-600 transition"
              >
                🗑 Удалить
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
