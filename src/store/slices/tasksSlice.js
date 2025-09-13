import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Async thunk to fetch tasks from JSON file
export const fetchTasks = createAsyncThunk(
  'tasks/fetchTasks',
  async () => {
    try {
      const response = await fetch('/tasks.json');
      if (!response.ok) {
        throw new Error('Failed to fetch tasks');
      }
      const tasks = await response.json();
      return tasks;
    } catch (error) {
      throw error;
    }
  }
);

// Load tasks from localStorage
const loadTasksFromStorage = () => {
  try {
    const savedTasks = localStorage.getItem('tasks');
    return savedTasks ? JSON.parse(savedTasks) : [];
  } catch (error) {
    console.error('Error loading tasks from localStorage:', error);
    return [];
  }
};

// Save tasks to localStorage
const saveTasksToStorage = (tasks) => {
  try {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  } catch (error) {
    console.error('Error saving tasks to localStorage:', error);
  }
};

const initialState = {
  tasks: loadTasksFromStorage(),
  loading: false,
  error: null,
  searchTerm: '',
  filterPriority: 'All',
  filterAssignee: 'All',
};

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addTask: (state, action) => {
      const newTask = {
        ...action.payload,
        id: Date.now(), // Simple ID generation
      };
      state.tasks.push(newTask);
      saveTasksToStorage(state.tasks);
    },
    updateTask: (state, action) => {
      const { id, updates } = action.payload;
      const taskIndex = state.tasks.findIndex(task => task.id === id);
      if (taskIndex !== -1) {
        state.tasks[taskIndex] = { ...state.tasks[taskIndex], ...updates };
        saveTasksToStorage(state.tasks);
      }
    },
    deleteTask: (state, action) => {
      state.tasks = state.tasks.filter(task => task.id !== action.payload);
      saveTasksToStorage(state.tasks);
    },
    moveTask: (state, action) => {
      const { id, newStatus } = action.payload;
      const taskIndex = state.tasks.findIndex(task => task.id === id);
      if (taskIndex !== -1) {
        state.tasks[taskIndex].status = newStatus;
        saveTasksToStorage(state.tasks);
      }
    },
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },
    setFilterPriority: (state, action) => {
      state.filterPriority = action.payload;
    },
    setFilterAssignee: (state, action) => {
      state.filterAssignee = action.payload;
    },
    clearFilters: (state) => {
      state.searchTerm = '';
      state.filterPriority = 'All';
      state.filterAssignee = 'All';
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.loading = false;
        // Only load from JSON if localStorage is empty
        if (state.tasks.length === 0) {
          state.tasks = action.payload;
          saveTasksToStorage(state.tasks);
        }
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const {
  addTask,
  updateTask,
  deleteTask,
  moveTask,
  setSearchTerm,
  setFilterPriority,
  setFilterAssignee,
  clearFilters,
} = tasksSlice.actions;

// Selectors
export const selectAllTasks = (state) => state.tasks.tasks;
export const selectTasksByStatus = (state, status) => 
  state.tasks.tasks.filter(task => task.status === status);
export const selectFilteredTasks = (state) => {
  const { tasks, searchTerm, filterPriority, filterAssignee } = state.tasks;
  
  return tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         task.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         task.assignee.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesPriority = filterPriority === 'All' || task.priority === filterPriority;
    const matchesAssignee = filterAssignee === 'All' || task.assignee === filterAssignee;
    
    return matchesSearch && matchesPriority && matchesAssignee;
  });
};
export const selectLoading = (state) => state.tasks.loading;
export const selectError = (state) => state.tasks.error;
export const selectSearchTerm = (state) => state.tasks.searchTerm;
export const selectFilterPriority = (state) => state.tasks.filterPriority;
export const selectFilterAssignee = (state) => state.tasks.filterAssignee;

export default tasksSlice.reducer;
