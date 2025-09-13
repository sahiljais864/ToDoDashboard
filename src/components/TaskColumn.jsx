import React from 'react';
import TaskCard from './TaskCard';
import { useSelector, useDispatch } from 'react-redux';
import { moveTask } from '../store/slices/tasksSlice';

const TaskColumn = ({ title, status, color, tasks }) => {
  const dispatch = useDispatch();

  const handleMoveTask = (taskId, newStatus) => {
    dispatch(moveTask({ id: taskId, newStatus }));
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 h-fit min-h-[500px]">
      {/* Column Header */}
      <div className="p-4 border-b border-gray-200 bg-white rounded-t-lg">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-800">
            {title}
          </h3>
          <div 
            className="w-6 h-6 rounded-full text-white text-xs font-bold flex items-center justify-center"
            style={{ backgroundColor: color }}
          >
            {tasks.length}
          </div>
        </div>
      </div>

      {/* Tasks Container */}
      <div className="p-4 min-h-[400px]">
        {tasks.length === 0 ? (
          <div className="flex items-center justify-center min-h-[200px] border-2 border-dashed border-gray-300 rounded-lg bg-white">
            <p className="text-gray-500 text-sm">
              No tasks in this column
            </p>
          </div>
        ) : (
          tasks.map((task) => (
            <TaskCard 
              key={task.id}
              task={task} 
              onMoveTask={handleMoveTask}
              currentStatus={status}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default TaskColumn;