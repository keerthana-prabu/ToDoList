import React, { useEffect, useState } from "react";
import axios from "axios";
import "./TaskList.css";

function Taskslist() {
  const [tasks, setTasks] = useState([]);

  const [newTask, setNewTask] = useState("");

  const handleAddTask = () => {
    if (newTask.trim() === "") {
      alert("Please enter a task");
      return;
    }

    axios
      .post("http://localhost:3000/tasks", { title: newTask })
      .then((response) => {
        const newaddedTask = {
          id: response.data.id,
          title: newTask,
          completed: 0,
        };

        setTasks([...tasks, newaddedTask]);
        setNewTask("");
      })
      .catch((error) => {
        console.error("Error adding task:", error);
        alert("Failed to add task!");
      });
  };

  const handleToggleComplete = (id, currentStatus) => {
    const updatedStatus = currentStatus ? 0 : 1;

    axios
      .put(`http://localhost:3000/tasks/${id}`, { completed: updatedStatus })
      .then(() => {
        setTasks(
          tasks.map((task) =>
            task.id === id ? { ...task, completed: updatedStatus } : task
          )
        );
      })
      .catch((error) => {
        console.error("Error updating task:", error);
        alert("Failed to update task");
      });
  };

  const handleDeleteTask = (id) => {
  axios.delete(`http://localhost:3000/tasks/${id}`)
    .then(() => {
      setTasks(tasks.filter((task) => task.id !== id));
    })
    .catch((error) => {
      console.error("Error deleting task:", error);
      alert("Failed to delete task");
    });
};


  useEffect(() => {
    axios
      .get("http://localhost:3000/tasks")
      .then((response) => {
        setTasks(response.data);
      })
      .catch((error) => {
        console.error("Error fetching task");
      });
  }, []);

  return (
    <>
      <div className="addtask">
        <input
          type="text"
          placeholder="Enter task"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />
        <button onClick={handleAddTask}>Add Task</button>
      </div>

      <div className="task">
        <h1>All Tasks </h1>
        <ul className="tasklist">
          {tasks.map((task) => (
            <li key={task.id}>
              <span>
                {" "}
                - {task.title}
              </span>
              <span
                className={task.completed ? "status-done" : "status-not-done"}
              >
                {task.completed ? "Done" : "Not Done"}
              </span>

              <button
                onClick={() => handleToggleComplete(task.id, task.completed)}
                className="toggle-btn"
              >
                {task.completed ? "Undo" : "Mark Done"}
              </button>

              <button
                onClick={() => handleDeleteTask(task.id)}
                className="delete"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default Taskslist;
