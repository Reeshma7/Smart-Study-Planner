import React, { useEffect, useState } from "react";
import axios from "axios";
import "../index.css";
import "./Dashboard.css";

function Dashboard() {
  const [tasks, setTasks] = useState([]);

  // Form states
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [deadline, setDeadline] = useState("");
  const [priority, setPriority] = useState("Medium");

  // Edit state
  const [editId, setEditId] = useState(null);

  const token = localStorage.getItem("token");

  // =========================
  // GET ALL TASKS
  // =========================
  const fetchTasks = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/task/get",
        {
          token,
        }
      );

      setTasks(res.data);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    }
  };

  // =========================
  // ADD / UPDATE TASK
  // =========================
  const saveTask = async () => {
    if (!title || !deadline) {
      alert("Please enter task title and deadline");
      return;
    }

    try {
      if (editId) {
        // UPDATE TASK
        await axios.post(
          "http://localhost:5000/api/task/update",
          {
            token,
            taskId: editId,
            title,
            description,
            deadline,
            priority,
          }
        );

        alert("Task Updated");

        setEditId(null);
      } else {
        // ADD TASK
        await axios.post(
          "http://localhost:5000/api/task/add",
          {
            token,
            title,
            description,
            deadline,
            priority,
          }
        );

        alert("Task Added");
      }

      clearForm();

      fetchTasks();
    } catch (error) {
      console.error("Error saving task:", error);
      alert("Something went wrong");
    }
  };

  // =========================
  // CLEAR FORM
  // =========================
  const clearForm = () => {
    setTitle("");
    setDescription("");
    setDeadline("");
    setPriority("Medium");
    setEditId(null);
  };

  // =========================
  // DELETE TASK
  // =========================
  const deleteTask = async (id) => {
    try {
      await axios.post(
        "http://localhost:5000/api/task/delete",
        {
          token,
          taskId: id,
        }
      );

      alert("Task Deleted");

      fetchTasks();
    } catch (error) {
      console.error("Error deleting task:", error);
      alert("Unable to delete task");
    }
  };

  // =========================
  // EDIT TASK
  // =========================
  const startEdit = (task) => {
    setEditId(task._id);

    setTitle(task.title);
    setDescription(task.description);
    setDeadline(task.deadline);
    setPriority(task.priority);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // =========================
  // CHANGE TASK STATUS
  // =========================
  const toggleStatus = async (task) => {
    try {
      const newStatus =
        task.status === "Completed"
          ? "Pending"
          : "Completed";

      await axios.post(
        "http://localhost:5000/api/task/status",
        {
          token,
          taskId: task._id,
          status: newStatus,
        }
      );

      fetchTasks();
    } catch (error) {
      console.error("Error updating status:", error);
      alert("Unable to update status");
    }
  };

  // =========================
  // LOGOUT
  // =========================
  const logout = () => {
    localStorage.removeItem("token");

    window.location.href = "/";
  };

  // =========================
  // STATISTICS
  // =========================

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const pendingTasks = tasks.filter(
    (task) => task.status !== "Completed"
  ).length;

  const highPriorityTasks = tasks.filter(
    (task) => task.priority === "High"
  ).length;

  // =========================
  // LOAD TASKS
  // =========================
  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="dashboard">

      {/* =========================
          HEADER
      ========================= */}

      <header className="dashboard-header">

        <div className="header-brand">

          <div className="header-logo">
            📚
          </div>

          <div>
            <h2>Smart Study Planner</h2>

            <p>
              Stay organized. Study smarter.
            </p>
          </div>

        </div>

        <button
          className="logout-btn"
          onClick={logout}
        >
          Logout
        </button>

      </header>


      {/* =========================
          MAIN CONTENT
      ========================= */}

      <main className="dashboard-main">

        {/* =========================
            WELCOME SECTION
        ========================= */}

        <section className="welcome-section">

          <div>

            <p className="small-heading">
              STUDY DASHBOARD
            </p>

            <h1>
              Plan your day,
              <span> achieve your goals.</span>
            </h1>

            <p>
              Keep track of your study tasks and
              stay focused on what matters.
            </p>

          </div>

        </section>


        {/* =========================
            STATISTICS
        ========================= */}

        <section className="stats-grid">

          {/* Total Tasks */}

          <div className="stat-card">

            <div className="stat-icon blue">
              📋
            </div>

            <div>

              <p>Total Tasks</p>

              <h3>
                {tasks.length}
              </h3>

            </div>

          </div>


          {/* Completed */}

          <div className="stat-card">

            <div className="stat-icon green">
              ✓
            </div>

            <div>

              <p>Completed</p>

              <h3>
                {completedTasks}
              </h3>

            </div>

          </div>


          {/* Pending */}

          <div className="stat-card">

            <div className="stat-icon orange">
              ⏳
            </div>

            <div>

              <p>Pending</p>

              <h3>
                {pendingTasks}
              </h3>

            </div>

          </div>


          {/* High Priority */}

          <div className="stat-card">

            <div className="stat-icon red">
              🔥
            </div>

            <div>

              <p>High Priority</p>

              <h3>
                {highPriorityTasks}
              </h3>

            </div>

          </div>

        </section>


        {/* =========================
            FORM + TASK LIST
        ========================= */}

        <section className="content-grid">

          {/* =========================
              CREATE TASK FORM
          ========================= */}

          <div className="task-form-card">

            <div className="section-title">

              <div>

                <h2>
                  {editId
                    ? "Update Task"
                    : "Create New Task"}
                </h2>

                <p>
                  {editId
                    ? "Update your study task"
                    : "Add a new task to your study plan"}
                </p>

              </div>


              {/* Cancel Edit */}

              {editId && (
                <button
                  className="cancel-btn"
                  onClick={clearForm}
                >
                  Cancel
                </button>
              )}

            </div>


            {/* Task Title */}

            <div className="form-field">

              <label>
                Task Title
              </label>

              <input
                type="text"
                placeholder="e.g. Learn React Hooks"
                value={title}
                onChange={(e) =>
                  setTitle(e.target.value)
                }
              />

            </div>


            {/* Description */}

            <div className="form-field">

              <label>
                Description
              </label>

              <textarea
                placeholder="Add a short description..."
                value={description}
                onChange={(e) =>
                  setDescription(e.target.value)
                }
              />

            </div>


            {/* Deadline + Priority */}

            <div className="form-row">

              <div className="form-field">

                <label>
                  Deadline
                </label>

                <input
                  type="date"
                  value={deadline}
                  onChange={(e) =>
                    setDeadline(e.target.value)
                  }
                />

              </div>


              <div className="form-field">

                <label>
                  Priority
                </label>

                <select
                  value={priority}
                  onChange={(e) =>
                    setPriority(e.target.value)
                  }
                >

                  <option value="Low">
                    Low
                  </option>

                  <option value="Medium">
                    Medium
                  </option>

                  <option value="High">
                    High
                  </option>

                </select>

              </div>

            </div>


            {/* Save Button */}

            <button
              className="add-task-btn"
              onClick={saveTask}
            >
              {editId
                ? "✓ Update Task"
                : "+ Add Task"}
            </button>

          </div>


          {/* =========================
              TASK LIST
          ========================= */}

          <div className="tasks-section">

            <div className="tasks-header">

              <div>

                <h2>
                  Your Tasks
                </h2>

                <p>
                  Manage your study activities
                </p>

              </div>

              <span className="task-count">
                {tasks.length}{" "}
                {tasks.length === 1
                  ? "task"
                  : "tasks"}
              </span>

            </div>


            {/* =========================
                EMPTY STATE
            ========================= */}

            {tasks.length === 0 ? (

              <div className="empty-state">

                <div className="empty-icon">
                  📚
                </div>

                <h3>
                  No tasks yet
                </h3>

                <p>
                  Create your first study task
                  to get started.
                </p>

              </div>

            ) : (

              /* =========================
                 TASK LIST
              ========================= */

              <div className="task-list">

                {tasks.map((task) => (

                  <div
                    className={`task-card ${
                      task.status === "Completed"
                        ? "completed-task"
                        : ""
                    }`}
                    key={task._id}
                  >

                    {/* Task Top */}

                    <div className="task-top">

                      <div>

                        <h3>
                          {task.title}
                        </h3>

                        <p>
                          {task.description ||
                            "No description provided"}
                        </p>

                      </div>


                      {/* Priority */}

                      <span
                        className={`priority ${
                          task.priority
                            ? task.priority.toLowerCase()
                            : "medium"
                        }`}
                      >
                        {task.priority}
                      </span>

                    </div>


                    {/* Task Details */}

                    <div className="task-details">

                      <span>
                        📅 {task.deadline}
                      </span>

                      <span
                        className={
                          task.status === "Completed"
                            ? "status completed"
                            : "status pending"
                        }
                      >

                        {task.status === "Completed"
                          ? "✓ Completed"
                          : "○ Pending"}

                      </span>

                    </div>


                    {/* Buttons */}

                    <div className="task-actions">

                      <button
                        className="complete-btn"
                        onClick={() =>
                          toggleStatus(task)
                        }
                      >

                        {task.status === "Completed"
                          ? "Mark Pending"
                          : "Mark Completed"}

                      </button>


                      <button
                        className="edit-btn"
                        onClick={() =>
                          startEdit(task)
                        }
                      >
                        Edit
                      </button>


                      <button
                        className="delete-btn"
                        onClick={() =>
                          deleteTask(task._id)
                        }
                      >
                        Delete
                      </button>

                    </div>

                  </div>

                ))}

              </div>

            )}

          </div>

        </section>

      </main>

    </div>
  );
}

export default Dashboard;