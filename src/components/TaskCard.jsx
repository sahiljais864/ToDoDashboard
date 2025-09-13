import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { deleteTask } from '../store/slices/tasksSlice';
import TaskForm from './TaskForm';

const TaskCard = ({ task, onMoveTask, currentStatus }) => {
  const dispatch = useDispatch();
  const [showMenu, setShowMenu] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const handleMenuToggle = (e) => {
    e.stopPropagation();
    setShowMenu(!showMenu);
  };

  const handleEdit = () => {
    setIsEditing(true);
    setShowMenu(false);
  };

  const handleDelete = () => {
    dispatch(deleteTask(task.id));
    setShowMenu(false);
  };

  const handleCloseEdit = () => {
    setIsEditing(false);
  };

  const handleMoveToStatus = (newStatus) => {
    onMoveTask(task.id, newStatus);
  };

  const getMoveButtons = () => {
    const statuses = ['To Do', 'In Progress', 'Done'];
    const otherStatuses = statuses.filter(s => s !== currentStatus);
    
    return otherStatuses.map(status => (
      <button
        key={status}
        onClick={() => handleMoveToStatus(status)}
        className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition-colors flex items-center space-x-1"
      >
        <span>→ Move to {status}</span>
      </button>
    ));
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High':
        return 'border-l-red-500 bg-red-50';
      case 'Medium':
        return 'border-l-yellow-500 bg-yellow-50';
      case 'Low':
        return 'border-l-green-500 bg-green-50';
      default:
        return 'border-l-gray-500 bg-gray-50';
    }
  };

  const getPriorityBadgeColor = (priority) => {
    switch (priority) {
      case 'High':
        return 'bg-red-500 text-white';
      case 'Medium':
        return 'bg-yellow-500 text-white';
      case 'Low':
        return 'bg-green-500 text-white';
      default:
        return 'bg-gray-500 text-white';
    }
  };

  const getInitials = (name) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  if (isEditing) {
    return (
      <TaskForm 
        task={task} 
        onClose={handleCloseEdit}
        isEditing={true}
      />
    );
  }

  return (
    <div className="relative">
      <div 
        className={`bg-white rounded-lg shadow-sm border-l-4 p-4 mb-3 transition-all duration-200 hover:shadow-md ${getPriorityColor(task.priority)}`}
      >
        {/* Header with Menu */}
        <div className="flex justify-between items-start mb-2">
          <h4 className="text-lg font-semibold text-gray-800 flex-1 mr-2 leading-tight">
            {task.title}
          </h4>
          <div className="relative">
            <button 
              onClick={handleMenuToggle}
              className="text-gray-400 hover:text-gray-600 p-1 rounded"
            >
              ⋯
            </button>
            
            {showMenu && (
              <div className="absolute right-0 mt-2 w-32 bg-white rounded-md shadow-lg border border-gray-200 z-10">
                <button
                  onClick={handleEdit}
                  className="flex items-center w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  ✏️ Edit
                </button>
                <button
                  onClick={handleDelete}
                  className="flex items-center w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                >
                  🗑️ Delete
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Description */}
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {task.description}
        </p>

        {/* Priority and Assignee */}
        <div className="flex justify-between items-center mb-3">
          <div className="flex items-center space-x-2">
            <span className="text-sm">🏷️</span>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityBadgeColor(task.priority)}`}>
              {task.priority}
            </span>
          </div>
          
          <div className="flex items-center space-x-2">
            <span className="text-sm">👤</span>
            <div className="flex items-center space-x-1">
              <div className="w-6 h-6 bg-blue-500 text-white text-xs rounded-full flex items-center justify-center font-medium">
                {getInitials(task.assignee)}
              </div>
              <span className="text-xs text-gray-600">
                {task.assignee}
              </span>
            </div>
          </div>
        </div>

        {/* Move Buttons */}
        <div className="flex flex-wrap gap-1">
          {getMoveButtons()}
        </div>
      </div>
    </div>
  );
};

export default TaskCard;