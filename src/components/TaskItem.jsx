import React, { useState } from 'react';
import { BASE_URL } from '../constants.js';

const TaskItem = ({ task, onUpdate, onDelete }) => {
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: task.title || '',
    description: task.description || '',
    status: task.status || 'todo',
    priority: task.priority || 'medium',
    category: task.category || 'general',
    dueDate: task.dueDate ? task.dueDate.split('T')[0] : ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleUpdate = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      
      const response = await fetch(`${BASE_URL}/tasks/${task._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          ...formData,
          dueDate: formData.dueDate || null
        })
      });

      const data = await response.json();

      if (data.success) {
        onUpdate(data.data);
        setEditing(false);
      } else {
        alert(data.message || 'Failed to update task. Please try again.');
      }
    } catch (error) {
      console.error('Error updating task:', error);
      alert('Failed to update task. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this task? This action cannot be undone.')) {
      setLoading(true);
      try {
        const token = localStorage.getItem('token');
        
        const response = await fetch(`${BASE_URL}/tasks/${task._id}`, {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        const data = await response.json();
        
        if (data.success) {
          onDelete(task._id);
        } else {
          alert(data.message || 'Failed to delete task. Please try again.');
          setLoading(false);
        }
      } catch (error) {
        console.error('Error deleting task:', error);
        alert('Failed to delete task. Please try again.');
        setLoading(false);
      }
    }
  };

  const handleQuickStatusChange = async (newStatus) => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      
      const response = await fetch(`${BASE_URL}/tasks/${task._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ 
          ...task, 
          status: newStatus 
        })
      });

      const data = await response.json();

      if (data.success) {
        onUpdate(data.data);
      } else {
        alert(data.message || 'Failed to update status. Please try again.');
      }
    } catch (error) {
      console.error('Error updating status:', error);
      alert('Failed to update status. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getPriorityStyles = () => {
    switch (task.priority) {
      case 'high': return {
        bg: 'bg-red-50 border-red-200',
        text: 'text-red-800',
        badge: 'bg-red-100 text-red-800',
        icon: '🔴'
      };
      case 'medium': return {
        bg: 'bg-yellow-50 border-yellow-200',
        text: 'text-yellow-800',
        badge: 'bg-yellow-100 text-yellow-800',
        icon: '🟡'
      };
      case 'low': return {
        bg: 'bg-green-50 border-green-200',
        text: 'text-green-800',
        badge: 'bg-green-100 text-green-800',
        icon: '🟢'
      };
      default: return {
        bg: 'bg-gray-50 border-gray-200',
        text: 'text-gray-800',
        badge: 'bg-gray-100 text-gray-800',
        icon: '⚪'
      };
    }
  };

  const getStatusStyles = () => {
    switch (task.status) {
      case 'completed': return {
        bg: 'bg-green-50 border-green-200',
        text: 'text-green-800',
        badge: 'bg-green-100 text-green-800',
        icon: '✅'
      };
      case 'in-progress': return {
        bg: 'bg-blue-50 border-blue-200',
        text: 'text-blue-800',
        badge: 'bg-blue-100 text-blue-800',
        icon: '⚡'
      };
      case 'todo': return {
        bg: 'bg-gray-50 border-gray-200',
        text: 'text-gray-800',
        badge: 'bg-gray-100 text-gray-800',
        icon: '📋'
      };
      default: return {
        bg: 'bg-gray-50 border-gray-200',
        text: 'text-gray-800',
        badge: 'bg-gray-100 text-gray-800',
        icon: '📋'
      };
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    const today = new Date();
    const diffTime = date - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) {
      return { text: `Overdue by ${Math.abs(diffDays)} days`, class: 'text-red-600' };
    } else if (diffDays === 0) {
      return { text: 'Due today', class: 'text-orange-600' };
    } else if (diffDays === 1) {
      return { text: 'Due tomorrow', class: 'text-yellow-600' };
    } else if (diffDays <= 7) {
      return { text: `Due in ${diffDays} days`, class: 'text-blue-600' };
    } else {
      return { text: date.toLocaleDateString(), class: 'text-gray-600' };
    }
  };

  const priorityStyles = getPriorityStyles();
  const statusStyles = getStatusStyles();
  const dueDateInfo = task.dueDate ? formatDate(task.dueDate) : null;

  if (editing) {
    return (
      <div className="border border-gray-200 rounded-xl p-6 bg-gray-50 shadow-sm">
        <div className="space-y-4">
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="Task title"
          />
          
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="Task description"
            rows="3"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="todo">📋 To Do</option>
              <option value="in-progress">⚡ In Progress</option>
              <option value="completed">✅ Completed</option>
            </select>
            
            <select
              name="priority"
              value={formData.priority}
              onChange={handleChange}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="low">🟢 Low Priority</option>
              <option value="medium">🟡 Medium Priority</option>
              <option value="high">🔴 High Priority</option>
            </select>

            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="general">General</option>
              <option value="development">Development</option>
              <option value="design">Design</option>
              <option value="marketing">Marketing</option>
              <option value="business">Business</option>
              <option value="personal">Personal</option>
              <option value="work">Work</option>
              <option value="study">Study</option>
            </select>
          </div>

          <input
            type="date"
            name="dueDate"
            value={formData.dueDate}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
          
          <div className="flex space-x-3 pt-4">
            <button 
              onClick={handleUpdate}
              disabled={loading}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors flex items-center"
            >
              {loading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Saving...
                </>
              ) : (
                'Save Changes'
              )}
            </button>
            <button 
              onClick={() => setEditing(false)}
              className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`px-6 py-4 hover:bg-gray-50 transition-colors ${task.priority === 'high' ? 'border-l-4 border-l-red-500 bg-red-50/30' : ''}`}>
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          {/* Task Title */}
          <div className="flex items-start justify-between mb-2">
            <h3 className={`text-base font-medium truncate ${task.status === 'completed' ? 'line-through text-gray-500' : 'text-gray-900'}`}>
              {task.title}
            </h3>
            
            {/* Quick Status Actions */}
            <div className="flex space-x-1 ml-3 flex-shrink-0">
              {task.status !== 'completed' && (
                <button
                  onClick={() => handleQuickStatusChange('completed')}
                  disabled={loading}
                  className="p-1.5 text-green-600 hover:bg-green-100 rounded-md transition-colors"
                  title="Mark as completed"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </button>
              )}
            </div>
          </div>
          
          {/* Description */}
          {task.description && (
            <p className="text-gray-600 text-sm mb-3 line-clamp-2">
              {task.description}
            </p>
          )}
          
          {/* Tags and Badges */}
          <div className="flex flex-wrap items-center gap-2 mb-3">
            {/* Status Badge */}
            <span className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium ${statusStyles.badge} ${statusStyles.bg}`}>
              {statusStyles.icon} {task.status.replace('-', ' ')}
            </span>
            
            {/* Priority Badge */}
            <span className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium ${priorityStyles.badge} ${priorityStyles.bg}`}>
              {priorityStyles.icon} {task.priority}
            </span>
            
            {/* Category Badge */}
            <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-700">
              {task.category.charAt(0).toUpperCase() + task.category.slice(1)}
            </span>
          </div>
          
          {/* Due Date and Timestamps */}
          <div className="flex items-center gap-4 text-xs text-gray-500">
            {dueDateInfo && (
              <span className={`flex items-center ${dueDateInfo.class}`}>
                <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                {dueDateInfo.text}
              </span>
            )}
            
            {task.createdAt && (
              <span className="flex items-center">
                <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {new Date(task.createdAt).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric'
                })}
              </span>
            )}
          </div>
        </div>
        
        {/* Action Buttons */}
        <div className="flex space-x-1 ml-4 flex-shrink-0">
          <button 
            onClick={() => setEditing(true)}
            disabled={loading}
            className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors disabled:opacity-50"
            title="Edit task"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </button>
          <button 
            onClick={handleDelete}
            disabled={loading}
            className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors disabled:opacity-50"
            title="Delete task"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>
      
      {/* Loading Overlay */}
      {loading && (
        <div className="absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center">
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
        </div>
      )}
    </div>
  );
};

export default TaskItem;