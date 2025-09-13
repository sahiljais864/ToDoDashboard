
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { 
  setSearchTerm, 
  setFilterPriority, 
  setFilterAssignee, 
  clearFilters,
  selectSearchTerm,
  selectFilterPriority,
  selectFilterAssignee,
  selectAllTasks
} from '../store/slices/tasksSlice';

const SearchAndFilter = () => {
  const dispatch = useDispatch();
  const searchTerm = useSelector(selectSearchTerm);
  const filterPriority = useSelector(selectFilterPriority);
  const filterAssignee = useSelector(selectFilterAssignee);
  const allTasks = useSelector(selectAllTasks);

  // Get unique assignees for filter dropdown
  const uniqueAssignees = [...new Set(allTasks.map(task => task.assignee))];

  const handleSearchChange = (event) => {
    dispatch(setSearchTerm(event.target.value));
  };

  const handlePriorityChange = (event) => {
    dispatch(setFilterPriority(event.target.value));
  };

  const handleAssigneeChange = (event) => {
    dispatch(setFilterAssignee(event.target.value));
  };

  const handleClearFilters = () => {
    dispatch(clearFilters());
  };

  const hasActiveFilters = searchTerm || filterPriority !== 'All' || filterAssignee !== 'All';

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
        {/* Search Field */}
        <div className="md:col-span-1">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Search Tasks
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <span className="text-gray-400">🔍</span>
            </div>
            <input
              type="text"
              placeholder="Search tasks..."
              value={searchTerm}
              onChange={handleSearchChange}
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Priority Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Priority
          </label>
          <select
            value={filterPriority}
            onChange={handlePriorityChange}
            className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="All">All Priorities</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </div>

        {/* Assignee Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Assignee
          </label>
          <select
            value={filterAssignee}
            onChange={handleAssigneeChange}
            className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="All">All Assignees</option>
            {uniqueAssignees.map((assignee) => (
              <option key={assignee} value={assignee}>
                {assignee}
              </option>
            ))}
          </select>
        </div>

        {/* Clear Filters Button */}
        <div>
          <button
            onClick={handleClearFilters}
            disabled={!hasActiveFilters}
            className="w-full px-4 py-2 border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Clear Filters
          </button>
        </div>
      </div>

      {/* Active Filters Display */}
      {hasActiveFilters && (
        <div className="mt-4 flex flex-wrap gap-2">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
            🔍
            Active Filters:
          </span>
          {searchTerm && (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
              Search: "{searchTerm}"
              <button
                onClick={() => dispatch(setSearchTerm(''))}
                className="ml-1 text-blue-600 hover:text-blue-800"
              >
                ×
              </button>
            </span>
          )}
          {filterPriority !== 'All' && (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
              Priority: {filterPriority}
              <button
                onClick={() => dispatch(setFilterPriority('All'))}
                className="ml-1 text-yellow-600 hover:text-yellow-800"
              >
                ×
              </button>
            </span>
          )}
          {filterAssignee !== 'All' && (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
              Assignee: {filterAssignee}
              <button
                onClick={() => dispatch(setFilterAssignee('All'))}
                className="ml-1 text-green-600 hover:text-green-800"
              >
                ×
              </button>
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchAndFilter;