
const prisma = require("../prisma");

// GET: Mengambil semua Task
exports.getAllTasks = async (req, res) => {
  try {
    const tasks = await prisma.task.findMany({
      orderBy: { id: "asc" }
    });

    res.json(tasks);
  } catch (error) {
    console.error("Gagal mengambil Task:", error);
    res.status(500).json({ message: "Gagal mengambil data Task" });
  }
};

// GET: Mengambil Task berdasarkan ID
exports.getTaskById = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "ID Task tidak valid" });
    }

    const task = await prisma.task.findUnique({
      where: { id }
    });

    if (!task) {
      return res.status(404).json({ message: "Task tidak ditemukan" });
    }

    res.json(task);
  } catch (error) {
    console.error("Gagal mengambil Task:", error);
    res.status(500).json({ message: "Gagal mengambil data Task" });
  }
};

// POST: Membuat Task baru
exports.createTask = async (req, res) => {
  try {
    const { title, description, completed } = req.body;

    if (!title || typeof title !== "string" || !title.trim()) {
      return res.status(400).json({ message: "Judul Task wajib diisi" });
    }

    const task = await prisma.task.create({
      data: {
        title: title.trim(),
        description: description ?? null,
        completed: completed ?? false
      }
    });

    res.status(201).json({
      message: "Task berhasil dibuat",
      data: task
    });
  } catch (error) {
    console.error("Gagal membuat Task:", error);
    res.status(500).json({ message: "Gagal membuat Task" });
  }
};

// PUT: Memperbarui Task
exports.updateTask = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "ID Task tidak valid" });
    }

    const { title, description, completed } = req.body;
    const data = {};

    if (title !== undefined) {
      if (typeof title !== "string" || !title.trim()) {
        return res.status(400).json({ message: "Judul Task tidak valid" });
      }
      data.title = title.trim();
    }

    if (description !== undefined) {
      data.description = description;
    }

    if (completed !== undefined) {
      data.completed = completed;
    }

    const task = await prisma.task.update({
      where: { id },
      data
    });

    res.json({
      message: "Task berhasil diperbarui",
      data: task
    });
  } catch (error) {
    console.error("Gagal memperbarui Task:", error);

    if (error.code === "P2025") {
      return res.status(404).json({ message: "Task tidak ditemukan" });
    }

    res.status(500).json({ message: "Gagal memperbarui Task" });
  }
};

// DELETE: Menghapus Task
exports.deleteTask = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "ID Task tidak valid" });
    }

    await prisma.task.delete({
      where: { id }
    });

    res.json({ message: "Task berhasil dihapus" });
  } catch (error) {
    console.error("Gagal menghapus Task:", error);

    if (error.code === "P2025") {
      return res.status(404).json({ message: "Task tidak ditemukan" });
    }

    res.status(500).json({ message: "Gagal menghapus Task" });
  }
};

