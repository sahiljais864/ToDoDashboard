import React from 'react';
import { useSelector } from 'react-redux';
import { selectFilteredTasks } from '../store/slices/tasksSlice';
import TaskColumn from './TaskColumn';
import SearchAndFilter from './SearchAndFilter';
import AddTaskButton from './AddTaskButton';

const Dashboard = () => {
  const tasks = useSelector(selectFilteredTasks);

  const getTasksByStatus = (status) => {
    return tasks.filter(task => task.status === status);
  };

  const columns = [
    { id: 'To Do', title: 'To Do', color: '#ef4444' },
    { id: 'In Progress', title: 'In Progress', color: '#f59e0b' },
    { id: 'Done', title: 'Done', color: '#10b981' }
  ];

  return (
    <div>
      {/* Search and Filter Section */}
      <div className="mb-6">
        <SearchAndFilter />
      </div>

      {/* Add Task Button */}
      <div className="mb-6 flex justify-center">
        <AddTaskButton />
      </div>

      {/* Task Columns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {columns.map((column) => (
          <TaskColumn
            key={column.id}
            title={column.title}
            status={column.id}
            color={column.color}
            tasks={getTasksByStatus(column.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
