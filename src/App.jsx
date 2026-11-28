
import { useState, useEffect } from 'react'
import {
  LayoutDashboard,
  FolderKanban,
  ListTodo,
  Users,
  CalendarDays,
  UserCircle,
  Sparkles
} from 'lucide-react'

import './App.css'


function App() {

  // Store projects
  const [projects, setProjects] = useState(() => {
  const savedProjects = localStorage.getItem('teamflow-projects')

  return savedProjects ? JSON.parse(savedProjects) : [
    {
      id: 1,
      name: 'College Hackathon',
      description: 'Build an innovative student solution.',
      status: 'In Progress'
    },
    {
      id: 2,
      name: 'Portfolio Website',
      description: 'Create a personal developer portfolio.',
      status: 'Planning'
    }
  ]
})// Save projects whenever they change
useEffect(() => {
  localStorage.setItem(
    'teamflow-projects',
    JSON.stringify(projects)
  )
}, [projects])

// Save tasks whenever they change

  // Control project form
  const [showForm, setShowForm] = useState(false)

  // Store input values
  const [projectName, setProjectName] = useState('')
  const [projectDescription, setProjectDescription] = useState('')
// Store tasks
const [tasks, setTasks] = useState(() => {
  const savedTasks = localStorage.getItem('teamflow-tasks')

  return savedTasks ? JSON.parse(savedTasks) : [
    {
      id: 1,
      title: 'Design the project dashboard',
      priority: 'High',
      completed: false
    },
    {
      id: 2,
      title: 'Prepare project documentation',
      priority: 'Medium',
      completed: true
    }
  ]
})// Save projects whenever they change
useEffect(() => {
  localStorage.setItem(
    'teamflow-projects',
    JSON.stringify(projects)
  )
}, [projects])

// Save tasks whenever they change
useEffect(() => {
  localStorage.setItem(
    'teamflow-tasks',
    JSON.stringify(tasks)
  )
}, [tasks])

// Control the task form
const [showTaskForm, setShowTaskForm] = useState(false)

// Store new task details
const [taskTitle, setTaskTitle] = useState('')
const [taskPriority, setTaskPriority] = useState('Medium')
const [taskDueDate, setTaskDueDate] = useState('')
const [selectedProject, setSelectedProject] = useState(
  projects.length > 0 ? String(projects[0].id) : ''
)
const [priorityFilter, setPriorityFilter] = useState('All')

  // Add new project
  
  // Add a new project
  function addProject() {
    if (projectName.trim() === '') {
      alert('Please enter a project name')
      return
    }

    const newProject = {
      id: Date.now(),
      name: projectName,
      description: projectDescription,
      status: 'Planning'
    }

    setProjects([...projects, newProject])

    setProjectName('')
    setProjectDescription('')
    setShowForm(false)
  }

  // Add a new task
  
  // Add a new task
  function addTask() {
    if (taskTitle.trim() === '') {
      alert('Please enter a task name')
      return
    }

    if (selectedProject === '') {
      alert('Please select a project')
      return
    }

    const newTask = {
      id: Date.now(),
      title: taskTitle,
      priority: taskPriority,
      dueDate: taskDueDate,
      projectId: selectedProject,
      completed: false
    }

    setTasks([...tasks, newTask])

    setTaskTitle('')
    setTaskPriority('Medium')
    setTaskDueDate('')
    setShowTaskForm(false)
  }

  // Complete or undo a task
  function toggleTask(taskId) {
    setTasks(
      tasks.map((task) =>
        task.id === taskId
          ? { ...task, completed: !task.completed }
          : task
      )
    )
  }

  // Delete a task
  function deleteTask(taskId) {
    setTasks(tasks.filter((task) => task.id !== taskId))
  }// Filter tasks based on priority
const filteredTasks = tasks.filter((task) => {
  if (priorityFilter === 'All') {
    return true
  }

  return task.priority === priorityFilter
})


  return (
    <div className="app">

      {/* Sidebar */}

{/* Sidebar */}

{/* Sidebar */}
<aside className="sidebar">

  <h2 className="logo">
    <Sparkles size={25} />
    TeamFlow AI
  </h2>

  <nav>
    <p className="nav-title">MENU</p>

    <a className="active" href="#">
      <LayoutDashboard size={19} />
      <span>Dashboard</span>
    </a>

    <a href="#">
      <FolderKanban size={19} />
      <span>My Projects</span>
    </a>

    <a href="#">
      <ListTodo size={19} />
      <span>My Tasks</span>
    </a>

    <a href="#">
      <Users size={19} />
      <span>Team Members</span>
    </a>

    <a href="#">
      <CalendarDays size={19} />
      <span>Calendar</span>
    </a>
  </nav>

  <div className="profile">
    <h4>
      <UserCircle size={19} />
      My Profile
    </h4>
    <p>Student Workspace</p>
  </div>

</aside>


      {/* Main Dashboard */}
      <main className="main-content">

        <header className="topbar">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome back! Let's get things done.</p>
          </div>

          <button
            className="new-project"
            onClick={() => setShowForm(!showForm)}
          >
            + New Project
          </button>
        </header>

        {/* Project Form */}
        {showForm && (
          <div className="project-form">
            <h2>Create New Project</h2>

            <input
              type="text"
              placeholder="Enter project name"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
            />

            <input
              type="text"
              placeholder="Enter project description"
              value={projectDescription}
              onChange={(e) => setProjectDescription(e.target.value)}
            />

            <button onClick={addProject}>
              Create Project
            </button>
          </div>
        )}

        {/* Overview Cards */}
        <section className="stats">

          <div className="stat-card">
            <p>Total Projects</p>
            <h2>{projects.length.toString().padStart(2, '0')}</h2>
          </div>

          <div className="stat-card">
            <p>Active Tasks</p>
            <h2>
  {tasks.filter((task) => !task.completed).length
    .toString()
    .padStart(2, '0')}
</h2>
          </div>

          <div className="stat-card">
            <p>Completed Tasks</p>
            <h2>
  {tasks.filter((task) => task.completed).length
    .toString()
    .padStart(2, '0')}
</h2>
          </div>

          <div className="stat-card">
            <p>Team Members</p>
            <h2>06</h2>
          </div>

        </section>

        {/* Projects */}
        <section className="content-section">
          <h2>Recent Projects</h2>

          {projects.map((project) => (
            <div className="project-card" key={project.id}>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <span>{project.status}</span>
            </div>
          ))}

        </section>

        {/* Tasks */}
        

{/* Tasks */}
<section className="content-section">

  <div className="task-heading">
    <h2>My Tasks</h2>

    <div className="task-heading-actions">
      <select
        value={priorityFilter}
        onChange={(e) => setPriorityFilter(e.target.value)}
      >
        <option value="All">All Tasks</option>
        <option value="High">High Priority</option>
        <option value="Medium">Medium Priority</option>
        <option value="Low">Low Priority</option>
      </select>

      <button
        className="new-project"
        onClick={() => setShowTaskForm(!showTaskForm)}
      >
        + Add Task
      </button>
    </div>
  </div>

  {/* Task Form */}
  {showTaskForm && (
    <div className="project-form">
      <h3>Create New Task</h3>
      <select
  value={selectedProject}
  onChange={(e) => setSelectedProject(e.target.value)}
>
  <option value="">Select Project</option>

  {projects.map((project) => (
    <option key={project.id} value={String(project.id)}>
      {project.name}
    </option>
  ))}
</select>

      <input
        type="text"
        placeholder="Enter task name"
        value={taskTitle}
        onChange={(e) => setTaskTitle(e.target.value)}
      />

      <select
        value={taskPriority}
        onChange={(e) => setTaskPriority(e.target.value)}
      >
        <option value="High">High Priority</option>
        <option value="Medium">Medium Priority</option>
        <option value="Low">Low Priority</option>
      </select>

      <input
        type="date"
        value={taskDueDate}
        onChange={(e) => setTaskDueDate(e.target.value)}
      />

      <button onClick={addTask}>
        Create Task
      </button>
    </div>
  )}

  {/* Task List */}
  {filteredTasks.map((task) => (
    <div className="task-card" key={task.id}>

      <div className="task-details">
        <p className={task.completed ? 'completed-task' : ''}>
          {task.title}
        </p>

        <span>{task.priority} Priority</span>
<span>
  Project: {
    projects.find(
      (project) => String(project.id) === String(task.projectId)
    )?.name || 'Unassigned'
  }
</span>
        <span>
          Due Date: {task.dueDate || 'Not set'}
        </span>

        <span>
          {task.completed ? 'Completed' : 'Pending'}
        </span>
      </div>

      <div className="task-actions">
        <button onClick={() => toggleTask(task.id)}>
          {task.completed ? 'Undo' : 'Complete'}
        </button>

        <button onClick={() => deleteTask(task.id)}>
          Delete
        </button>
      </div>

    </div>
  ))}

</section>


      </main>
    </div>
  )
}

export default App
