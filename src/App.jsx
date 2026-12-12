import { useState } from 'react'
import MenuBar from './components/interface/MenuBar.jsx'
import './App.css'
import { PROJECTS } from "./data.js";
import MainContent from './components/interface/MainContent.jsx';

function App() {

  const [projects, setProjects] = useState(PROJECTS);
  const [selectedProjectTitle, setSelectedProjectTitle] = useState(projects[0]?.title || '');
  const [isCreatingProject, setIsCreatingProject] = useState(false);
  const selectedProject = projects.find((project) => project.title === selectedProjectTitle);


  function handleSelectedProjectTitle(title) {
    setSelectedProjectTitle(title);
    handleIsCreatingProject(false);
  }

  function handleIsCreatingProject(isCreating) {
    setIsCreatingProject(isCreating);
  }

  function handleCreatingProject(newProject) {
    console.log(newProject)
    setProjects((prevProjects) => [...prevProjects, newProject]);
  }

  function handleAddTaskProject(newTaskText) {

    setProjects((prevProjects) => prevProjects.map(
      project => project.title === selectedProject.title ? {
        ...project,
        tasks: [...project.tasks, { descriptionTask: newTaskText, done: false }]
      } : project
    ));
  }

  function handleToggleTask(taskDescription) {
    setProjects((prevProjects) => prevProjects.map(
      project => project.title === selectedProject.title ? {
        ...project,
        tasks: project.tasks.map(
          task => task.descriptionTask === taskDescription ?
            { ...task, done: !task.done } :
            task
        )
      } : project
    ));
  }

  console.log(selectedProjectTitle)

  return (
    <>
      <main className='flex flex-row w-full'>
        <MenuBar
          projects={projects}
          selectedProject={selectedProject}
          handleSelectedProjectTitle={handleSelectedProjectTitle}
          handleIsCreatingProject={handleIsCreatingProject}
        />
        <MainContent
          selectedProject={selectedProject}
          isCreatingProject={isCreatingProject}
          handleAddTask={handleAddTaskProject}
          handleToggleTask={handleToggleTask}
          handleCreatingProject={handleCreatingProject}
        />
      </main>
    </>
  )
}

export default App
