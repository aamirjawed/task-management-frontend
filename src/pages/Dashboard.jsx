import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/authContext';
import TaskList from '../components/TaskList';
import AddTask from '../components/AddTask';
import { BASE_URL } from '../constants.js';

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [showAddTask, setShowAddTask] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const { user } = useAuth();

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      const res = await fetch(`${BASE_URL}/tasks`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.success) {
        setTasks(data.data || []);
        setError('');
      } else {
        setError(data.message || 'Could not fetch tasks');
      }
    } catch (e) {
      console.error(e);
      setError('Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const addNewTask = (newTask) => {
    setTasks([newTask, ...tasks]);
    setShowAddTask(false);
  };

  const updateTask = (updatedTask) => {
    setTasks(tasks.map(t => t._id === updatedTask._id ? updatedTask : t));
  };

  const deleteTask = (taskId) => {
    setTasks(tasks.filter(t => t._id !== taskId));
  };

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <p>Loading tasks...</p>
      </div>
    );
  }

  return (
    <div className="p-4">
      {/* Welcome */}
      <div className="mb-6 bg-blue-500 text-white p-4 rounded">
        <h1 className="text-2xl">Hello {user?.name || 'User'}</h1>
        <p>You have {tasks.length} tasks</p>
      </div>

      {/* Error */}
      {error && (
        <div className="bg-red-100 text-red-600 p-3 mb-4 rounded">
          {error} <button onClick={fetchTasks} className="underline">Retry</button>
        </div>
      )}

      {/* Add Task Button */}
      <div className="mb-4">
        <button
          onClick={() => setShowAddTask(!showAddTask)}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          {showAddTask ? 'Cancel' : 'Add Task'}
        </button>
      </div>

      {/* Add Task Form */}
      {showAddTask && (
        <div className="mb-4 border p-3 rounded">
          <AddTask onTaskAdded={addNewTask} onCancel={() => setShowAddTask(false)} />
        </div>
      )}

      {/* Task List */}
      {tasks.length > 0 ? (
        <TaskList tasks={tasks} onTaskUpdate={updateTask} onTaskDelete={deleteTask} />
      ) : (
        <div className="text-center mt-10">
          <p className="text-gray-600">No tasks yet. Add one above!</p>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
