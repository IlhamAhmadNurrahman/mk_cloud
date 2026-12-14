
import { useEffect, useState } from "react";
import api from "./services/api";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");

  const loadTasks = async () => {
    try {
      setError("");
      const response = await api.get("/tasks");
      setTasks(response.data);
    } catch (err) {
      setError(err.response?.data?.message || "Gagal mengambil data tugas. Periksa koneksi backend.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    try {
      setSaving(true);
      setError("");

      if (editingId) {
        await api.put(`/tasks/${editingId}`, {
          title,
          description,
        });
      } else {
        await api.post("/tasks", {
          title,
          description,
          completed: false,
        });
      }

      resetForm();
      await loadTasks();
    } catch (err) {
      setError(err.response?.data?.message || "Gagal menyimpan tugas.");
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (task) => {
    setEditingId(task.id);
    setTitle(task.title);
    setDescription(task.description || "");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Yakin ingin menghapus tugas ini?")) return;

    try {
      await api.delete(`/tasks/${id}`);
      await loadTasks();
    } catch (err) {
      setError(err.response?.data?.message || "Gagal menghapus tugas.");
    }
  };

  const toggleCompleted = async (task) => {
    try {
      await api.put(`/tasks/${task.id}`, {
        completed: !task.completed,
      });
      await loadTasks();
    } catch (err) {
      setError(err.response?.data?.message || "Gagal memperbarui status tugas.");
    }
  };

  const completedCount = tasks.filter((task) => task.completed).length;
  const pendingCount = tasks.length - completedCount;

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-content">
          <div>
            <p className="eyebrow">PRODUCTIVITY DASHBOARD</p>
            <h1>Task Management</h1>
            <p className="subtitle">Kelola dan pantau semua tugasmu dalam satu tempat.</p>
          </div>
          <div className="header-icon">✓</div>
        </div>
      </header>

      <main className="main-content">
        <section className="stats-grid">
          <div className="stat-card">
            <span>Total Tugas</span>
            <strong>{tasks.length}</strong>
          </div>
          <div className="stat-card">
            <span>Belum Selesai</span>
            <strong>{pendingCount}</strong>
          </div>
          <div className="stat-card">
            <span>Selesai</span>
            <strong>{completedCount}</strong>
          </div>
        </section>

        <section className="content-grid">
          <div className="panel form-panel">
            <div className="panel-heading">
              <div>
                <h2>{editingId ? "Edit Tugas" : "Tambah Tugas"}</h2>
                <p>{editingId ? "Perbarui informasi tugas." : "Masukkan tugas baru."}</p>
              </div>
            </div>

            <form onSubmit={handleSubmit}>
              <label htmlFor="title">Judul Tugas</label>
              <input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Contoh: Menyelesaikan laporan"
                required
              />

              <label htmlFor="description">Deskripsi</label>
              <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Tambahkan detail tugas..."
                rows="4"
              />

              <div className="form-actions">
                <button className="primary-button" type="submit" disabled={saving}>
                  {saving ? "Menyimpan..." : editingId ? "Simpan Perubahan" : "Tambah Tugas"}
                </button>
                {editingId && (
                  <button className="secondary-button" type="button" onClick={resetForm}>
                    Batal
                  </button>
                )}
              </div>
            </form>
          </div>

          <div className="panel tasks-panel">
            <div className="panel-heading">
              <div>
                <h2>Daftar Tugas</h2>
                <p>Semua tugas yang tersimpan di database.</p>
              </div>
              <span className="task-count">{tasks.length} tugas</span>
            </div>

            {error && <div className="error-message">{error}</div>}

            {loading ? (
              <p className="empty-state">Memuat data tugas...</p>
            ) : tasks.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">📝</div>
                <h3>Belum ada tugas</h3>
                <p>Tambahkan tugas pertamamu melalui formulir.</p>
              </div>
            ) : (
              <div className="task-list">
                {tasks.map((task) => (
                  <article className={`task-item ${task.completed ? "is-completed" : ""}`} key={task.id}>
                    <input
                      className="task-checkbox"
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => toggleCompleted(task)}
                      aria-label={`Tandai ${task.title} selesai`}
                    />

                    <div className="task-details">
                      <h3>{task.title}</h3>
                      <p>{task.description || "Tidak ada deskripsi."}</p>
                      <span className={`status ${task.completed ? "done" : "pending"}`}>
                        {task.completed ? "Selesai" : "Belum selesai"}
                      </span>
                    </div>

                    <div className="task-actions">
                      <button type="button" onClick={() => handleEdit(task)}>
                        Edit
                      </button>
                      <button type="button" className="delete-button" onClick={() => handleDelete(task.id)}>
                        Hapus
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <footer className="app-footer">
        Task Management Application · React & Node.js
      </footer>
    </div>
  );
}

export default App;

