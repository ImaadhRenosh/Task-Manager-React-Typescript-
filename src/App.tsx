
import './App.css'
import Header from './components/Header/Header'
import TaskForm from './components/TaskForm/TaskForm'
import TasksContainer from './components/TasksContainer/TasksContainer'
import TaskStats from './components/TaskStats/TaskStats'


function App() {

  return (
    <div>
      <Header name="My App" subtitle="Welcome to my app" />
    
      <TaskForm/>
      <TaskStats/>
      <TasksContainer/>
    </div>
  )
}

export default App
