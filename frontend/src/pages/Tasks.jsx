import { useState, useEffect } from "react";

const API = "http://localhost:8080/api/tasks";

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [assignedTo, setAssignedTo] = useState("");
  const [editId, setEditId] = useState(null);

  // Get all tasks from the backend
  const loadTasks = () => {
    fetch(API)
      .then((res) => res.json())
      .then((data) => setTasks(data))
      .catch(() => console.log("Server error"));
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const clearForm = () => {
    setTitle("");
    setDescription("");
    setAssignedTo("");
    setEditId(null);
  };

  // Add a new task, or update one if editId is set
  const handleSubmit = (e) => {
    e.preventDefault();

    const url = editId ? `${API}/${editId}` : API;
    const method = editId ? "PUT" : "POST";

    fetch(url, {
      method: method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description, assignedTo }),
    }).then(() => {
      clearForm();
      loadTasks();
    });
  };

  // Put the task values back in the form for editing
  const handleEdit = (task) => {
    setEditId(task.id);
    setTitle(task.title);
    setDescription(task.description || "");
    setAssignedTo(task.assignedTo || "");
  };

  const handleDelete = (id) => {
    fetch(`${API}/${id}`, { method: "DELETE" }).then(() => loadTasks());
  };

  const handleStatus = (id, status) => {
    fetch(`${API}/${id}/status?status=${status}`, { method: "PUT" }).then(() =>
      loadTasks()
    );
  };

  return (
    <div>
      <h2>Tasks</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <input
          type="text"
          placeholder="Assign to (employee name)"
          value={assignedTo}
          onChange={(e) => setAssignedTo(e.target.value)}
        />
        <button type="submit">{editId ? "Update Task" : "Add Task"}</button>
        {editId && (
          <button type="button" onClick={clearForm}>
            Cancel
          </button>
        )}
      </form>

      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Title</th>
            <th>Description</th>
            <th>Assigned To</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => (
            <tr key={task.id}>
              <td>{task.title}</td>
              <td>{task.description}</td>
              <td>{task.assignedTo}</td>
              <td>
                <select
                  value={task.status}
                  onChange={(e) => handleStatus(task.id, e.target.value)}
                >
                  <option value="PENDING">PENDING</option>
                  <option value="IN_PROGRESS">IN_PROGRESS</option>
                  <option value="COMPLETED">COMPLETED</option>
                </select>
              </td>
              <td>
                <button onClick={() => handleEdit(task)}>Edit</button>
                <button onClick={() => handleDelete(task.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Tasks;