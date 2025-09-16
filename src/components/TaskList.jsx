import React, { useState } from 'react';
import TaskItem from './TaskItem';

const TaskList = ({ tasks, onTaskUpdate, onTaskDelete }) => {
  const [filters, setFilters] = useState({
    status: 'all',
    priority: 'all',
    category: 'all'
  });
  const [sortBy, setSortBy] = useState('createdAt');
  const [searchTerm, setSearchTerm] = useState('');

  // Get unique values for filter options
  const uniqueCategories = [...new Set(tasks.map(task => task.category))].filter(Boolean);
  const priorities = ['high', 'medium', 'low'];
  const statuses = ['todo', 'in-progress', 'completed'];

  // Filter and sort tasks
  const filteredAndSortedTasks = tasks
    .filter(task => {
      // Status filter
      if (filters.status !== 'all' && task.status !== filters.status) return false;
      
      // Priority filter
      if (filters.priority !== 'all' && task.priority !== filters.priority) return false;
      
      // Category filter
      if (filters.category !== 'all' && task.category !== filters.category) return false;
      
      // Search filter
      if (searchTerm) {
        const searchLower = searchTerm.toLowerCase();
        return (
          task.title.toLowerCase().includes(searchLower) ||
          (task.description && task.description.toLowerCase().includes(searchLower)) ||
          task.category.toLowerCase().includes(searchLower)
        );
      }
      
      return true;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'priority':
          const priorityOrder = { high: 3, medium: 2, low: 1 };
          return priorityOrder[b.priority] - priorityOrder[a.priority];
        case 'dueDate':
          if (!a.dueDate && !b.dueDate) return 0;
          if (!a.dueDate) return 1;
          if (!b.dueDate) return -1;
          return new Date(a.dueDate) - new Date(b.dueDate);
        case 'title':
          return a.title.localeCompare(b.title);
        case 'status':
          const statusOrder = { todo: 1, 'in-progress': 2, completed: 3 };
          return statusOrder[a.status] - statusOrder[b.status];
        default: // createdAt
          return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
      }
    });

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const clearFilters = () => {
    setFilters({
      status: 'all',
      priority: 'all',
      category: 'all'
    });
    setSearchTerm('');
    setSortBy('createdAt');
  };

  const getStatusCount = (status) => {
    return tasks.filter(task => task.status === status).length;
  };

  const getPriorityCount = (priority) => {
    return tasks.filter(task => task.priority === priority).length;
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-200 bg-gray-50 rounded-t-lg">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Tasks</h2>
          <div className="text-sm text-gray-500">
            {filteredAndSortedTasks.length} of {tasks.length} tasks
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="p-6 space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search tasks..."
            className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
          />
          <svg className="w-4 h-4 text-gray-400 absolute left-3 top-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          {/* Status Filter */}
          <div>
            <select 
              value={filters.status} 
              onChange={(e) => handleFilterChange('status', e.target.value)}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
            >
              <option value="all">All Status</option>
              <option value="todo">To Do ({getStatusCount('todo')})</option>
              <option value="in-progress">In Progress ({getStatusCount('in-progress')})</option>
              <option value="completed">Completed ({getStatusCount('completed')})</option>
            </select>
          </div>

          {/* Priority Filter */}
          <div>
            <select 
              value={filters.priority} 
              onChange={(e) => handleFilterChange('priority', e.target.value)}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
            >
              <option value="all">All Priorities</option>
              <option value="high">High ({getPriorityCount('high')})</option>
              <option value="medium">Medium ({getPriorityCount('medium')})</option>
              <option value="low">Low ({getPriorityCount('low')})</option>
            </select>
          </div>

          {/* Category Filter */}
          <div>
            <select 
              value={filters.category} 
              onChange={(e) => handleFilterChange('category', e.target.value)}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
            >
              <option value="all">All Categories</option>
              {uniqueCategories.map(category => (
                <option key={category} value={category}>
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </option>
              ))}
            </select>
          </div>

          {/* Sort */}
          <div>
            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
            >
              <option value="createdAt">Date Created</option>
              <option value="priority">Priority</option>
              <option value="dueDate">Due Date</option>
              <option value="title">Title</option>
              <option value="status">Status</option>
            </select>
          </div>
        </div>

        {/* Active Filters Display */}
        {(filters.status !== 'all' || filters.priority !== 'all' || filters.category !== 'all' || searchTerm) && (
          <div className="flex flex-wrap gap-2">
            {searchTerm && (
              <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200">
                Search: "{searchTerm}"
                <button
                  onClick={() => setSearchTerm('')}
                  className="ml-1.5 hover:text-blue-900"
                >
                  ×
                </button>
              </span>
            )}
            {filters.status !== 'all' && (
              <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-green-50 text-green-700 border border-green-200">
                Status: {filters.status}
                <button
                  onClick={() => handleFilterChange('status', 'all')}
                  className="ml-1.5 hover:text-green-900"
                >
                  ×
                </button>
              </span>
            )}
            {filters.priority !== 'all' && (
              <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-yellow-50 text-yellow-700 border border-yellow-200">
                Priority: {filters.priority}
                <button
                  onClick={() => handleFilterChange('priority', 'all')}
                  className="ml-1.5 hover:text-yellow-900"
                >
                  ×
                </button>
              </span>
            )}
            {filters.category !== 'all' && (
              <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-purple-50 text-purple-700 border border-purple-200">
                Category: {filters.category}
                <button
                  onClick={() => handleFilterChange('category', 'all')}
                  className="ml-1.5 hover:text-purple-900"
                >
                  ×
                </button>
              </span>
            )}
            <button
              onClick={clearFilters}
              className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-50 text-gray-700 border border-gray-200 hover:bg-gray-100"
            >
              Clear all
            </button>
          </div>
        )}
      </div>

      {/* Tasks */}
      {filteredAndSortedTasks.length === 0 ? (
        <div className="text-center py-16 px-6">
          <div className="text-gray-300 text-5xl mb-4">
            {tasks.length === 0 ? '📝' : '🔍'}
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            {tasks.length === 0 
              ? 'No tasks yet' 
              : 'No tasks found'
            }
          </h3>
          <p className="text-gray-500 text-sm mb-4">
            {tasks.length === 0 
              ? 'Create your first task to get started!' 
              : 'Try adjusting your filters to see more tasks.'
            }
          </p>
          {tasks.length > 0 && (
            <button 
              onClick={clearFilters}
              className="inline-flex items-center px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors"
            >
              Clear filters
            </button>
          )}
        </div>
      ) : (
        <div className="divide-y divide-gray-200">
          {filteredAndSortedTasks.map(task => (
            <TaskItem 
              key={task._id}
              task={task}
              onUpdate={onTaskUpdate}
              onDelete={onTaskDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default TaskList;