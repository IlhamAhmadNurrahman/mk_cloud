import { useState, useEffect } from "react";
import api from "./services/api";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [editId, setEditId] = useState(null);

  const fetchTasks = async () => {
    try {
      const res = await api.get("/tasks");
      setTasks(res.data);
    } catch (err) {
      console.error("Gagal mengambil data:", err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    try {
      if (editId) {
        await api.put(`/tasks/${editId}`, { title, description });
        alert("Task berhasil diperbarui");
        setEditId(null);
      } else {
        await api.post("/tasks", { title, description });
      }
      setTitle("");
      setDescription("");
      fetchTasks();
    } catch (err) {
      console.error("Gagal menyimpan task:", err);
    }
  };

  const handleEdit = (task) => {
    setEditId(task.id);
    setTitle(task.title);
    setDescription(task.description || "");
  };

  const handleCancel = () => {
    setEditId(null);
    setTitle("");
    setDescription("");
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      fetchTasks();
    } catch (err) {
      console.error("Gagal menghapus task:", err);
    }
  };

  return (
    <div className="layout">
      <header className="topbar">IoT Server Monitoring Dashboard</header>
      <div className="main-container">
        <aside className="sidebar">
          <div className="sidebar-title">Menu</div>
          <ul className="sidebar-menu">
            <li className="active">Dashboard</li>
            <li>Servers</li>
            <li>Add Server</li>
          </ul>
        </aside>

        <main className="content">
          <h1 className="page-title">Dashboard Management Server</h1>

          <div className="stats-grid">
            <div className="stat-card card-blue">
              <span className="stat-label">Total Server</span>
              <span className="stat-value">{tasks.length}</span>
            </div>
            <div className="stat-card card-green">
              <span className="stat-label">Running</span>
              <span className="stat-value">0</span>
            </div>
            <div className="stat-card card-red">
              <span className="stat-label">Stopped</span>
              <span className="stat-value">0</span>
            </div>
            <div className="stat-card card-yellow">
              <span className="stat-label">Maintenance</span>
              <span className="stat-value">0</span>
            </div>
          </div>

          <div className="panel-card">
            <div className="panel-header">{editId ? "Edit Task" : "Tambah Task"}</div>
            <form onSubmit={handleSubmit} className="panel-body">
              <div className="form-group">
                <label>Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea
                  rows="3"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>
              <div className="form-actions">
                <button type="submit" className="btn btn-primary">
                  {editId ? "Update" : "Save"}
                </button>
                {editId && (
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={handleCancel}
                  >
                    Batal
                  </button>
                )}
              </div>
            </form>
          </div>

          <div className="panel-card">
            <div className="panel-header">Task List</div>
            <div className="panel-body table-responsive">
              <table className="task-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Title</th>
                    <th>Description</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {tasks.length === 0 ? (
                    <tr>
                      <td colSpan="5" style={{ textAlign: "center", color: "#888" }}>
                        Belum ada data task
                      </td>
                    </tr>
                  ) : (
                    tasks.map((task) => (
                      <tr key={task.id}>
                        <td>{task.id}</td>
                        <td>{task.title}</td>
                        <td>{task.description}</td>
                        <td>{task.completed ? "Selesai" : ""}</td>
                        <td>
                          <button
                            className="btn btn-warning btn-sm"
                            onClick={() => handleEdit(task)}
                          >
                            Edit
                          </button>
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => handleDelete(task.id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
