import React, { useState } from 'react';
import TaskForm from './TaskForm';

const AddTaskButton = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);

  const handleOpenForm = () => {
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
  };

  return (
    <>
      <button
        onClick={handleOpenForm}
        className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center space-x-2 shadow-lg hover:shadow-xl"
      >
        <span>➕</span>
        <span>Add New Task</span>
      </button>

      {isFormOpen && (
        <TaskForm 
          onClose={handleCloseForm}
          isEditing={false}
        />
      )}
    </>
  );
};

export default AddTaskButton;