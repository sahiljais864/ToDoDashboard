# Task Management Dashboard

A modern, responsive task management application built with React.js, Redux Toolkit, and Material UI. This application provides a comprehensive solution for managing tasks with drag-and-drop functionality, search, filtering, and persistent storage.

## 🚀 Features

### Core Features
- **Three-Column Layout**: Tasks organized in "To Do", "In Progress", and "Done" columns
- **CRUD Operations**: Create, Read, Update, Delete, and Move tasks
- **Drag & Drop**: Intuitive task movement between columns
- **Task Details**: Each task displays title, description, priority, and assignee
- **Responsive Design**: Works seamlessly on desktop and mobile devices

### Advanced Features
- **Search Functionality**: Search tasks by title, description, or assignee
- **Filtering**: Filter by priority level and assignee
- **Local Storage**: Tasks persist between browser sessions
- **Form Validation**: Comprehensive validation using React Hook Form
- **Loading States**: Smooth loading indicators and error handling
- **Modern UI**: Clean, professional interface with Material UI components

## 🛠️ Tech Stack

- **Frontend**: React 19.1.1 with Vite
- **State Management**: Redux Toolkit
- **UI Library**: Material UI (MUI) with Emotion
- **Styling**: Tailwind CSS
- **Form Handling**: React Hook Form
- **Drag & Drop**: react-beautiful-dnd
- **Icons**: Material UI Icons

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd task-management-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## 🎯 Usage

### Adding Tasks
1. Click the "Add New Task" button
2. Fill in the task details (title, description, priority, assignee, status)
3. Click "Add Task" to save

### Managing Tasks
- **Edit**: Click the three-dot menu on any task card and select "Edit"
- **Delete**: Click the three-dot menu and select "Delete"
- **Move**: Drag and drop tasks between columns
- **Search**: Use the search bar to find specific tasks
- **Filter**: Use the priority and assignee filters to narrow down results

### Task Priorities
- **High**: Red indicator (urgent tasks)
- **Medium**: Yellow indicator (normal priority)
- **Low**: Green indicator (low priority)

## 📁 Project Structure

```
src/
├── components/           # React components
│   ├── Dashboard.jsx    # Main dashboard layout
│   ├── TaskColumn.jsx   # Individual task columns
│   ├── TaskCard.jsx     # Individual task cards
│   ├── TaskForm.jsx     # Add/Edit task form
│   ├── SearchAndFilter.jsx # Search and filter controls
│   ├── AddTaskButton.jsx   # Add task button
│   ├── Header.jsx       # Application header
│   ├── LoadingSpinner.jsx # Loading state component
│   └── ErrorMessage.jsx # Error state component
├── store/               # Redux store configuration
│   ├── store.js         # Store setup
│   └── slices/          # Redux slices
│       └── tasksSlice.js # Tasks state management
├── App.jsx              # Main application component
├── main.jsx             # Application entry point
└── index.css            # Global styles and Tailwind imports
```

## 🔧 Redux State Management

The application uses Redux Toolkit for state management with the following structure:

### Tasks Slice
- **State**: tasks, loading, error, searchTerm, filterPriority, filterAssignee
- **Actions**: addTask, updateTask, deleteTask, moveTask, setSearchTerm, setFilterPriority, setFilterAssignee, clearFilters
- **Async Actions**: fetchTasks (loads from JSON file)
- **Selectors**: Various selectors for filtered and organized data

### Data Flow
1. Tasks are loaded from `public/tasks.json` on app initialization
2. All changes are persisted to localStorage
3. State updates trigger UI re-renders
4. Search and filter operations work on the Redux state

## 🎨 UI/UX Features

- **Material Design**: Consistent with Google's Material Design principles
- **Responsive Layout**: Adapts to different screen sizes
- **Smooth Animations**: Hover effects and transitions
- **Color-coded Priorities**: Visual priority indicators
- **User Avatars**: Initials-based avatars for assignees
- **Drag Feedback**: Visual feedback during drag operations

## 🚀 Deployment

### Vercel Deployment
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy with default settings

### Netlify Deployment
1. Build the project: `npm run build`
2. Upload the `dist` folder to Netlify
3. Configure redirects for SPA routing

## 📝 Sample Data

The application comes with sample tasks in `public/tasks.json`:
- Design Login Page (High priority, To Do)
- API Integration (Medium priority, In Progress)
- Write Unit Tests (Low priority, Done)
- Setup Redux Store (High priority, To Do)
- Implement Search Filter (Medium priority, In Progress)

## 🔍 Key Features Implementation

### Drag & Drop
- Uses `react-beautiful-dnd` for smooth drag and drop
- Visual feedback during drag operations
- Automatic state updates when tasks are moved

### Search & Filter
- Real-time search across title, description, and assignee
- Priority and assignee filtering
- Combined filter functionality
- Clear filters option

### Form Validation
- Required field validation
- Minimum length requirements
- Real-time validation feedback
- Error message display

### Local Storage
- Automatic saving of all task changes
- Data persistence across browser sessions
- Fallback to JSON file if localStorage is empty

## 🎯 Future Enhancements

- User authentication and multi-user support
- Task due dates and reminders
- File attachments for tasks
- Team collaboration features
- Advanced reporting and analytics
- Dark mode theme
- Task templates
- Bulk operations

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

**Built with ❤️ using React, Redux Toolkit, and Material UI**