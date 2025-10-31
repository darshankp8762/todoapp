import React, { useState, useEffect } from "react";
import axiosInstance from "../api";
import TaskForm from "./TaskForm";

const TaskList = () => {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    try {
      const res = await axiosInstance.get("tasks/");
      setTasks(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const deleteTask = async (id) => {
    try {
      await axiosInstance.delete(`tasks/${id}/`);
      setTasks(tasks.filter((task) => task.id !== id));
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div>
      <h2 className="mb-3">Tasks</h2>
      <TaskForm fetchTasks={fetchTasks} />
      {tasks.length === 0 && <p className="text-muted">No tasks yet — add one above 👆</p>}
      <div className="row">
        {tasks.map((task) => (
          <div className="col-md-4 mb-3" key={task.id}>
            <div className="card shadow-sm">
              <div className="card-body">
                <h5 className="card-title">
                  {task.title} 
                </h5>
                <p className="card-text">{task.description}</p>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => deleteTask(task.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TaskList;


