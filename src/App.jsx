import { useState } from 'react'
import MenuBar from './components/interface/MenuBar.jsx'
import './App.css'
import { PROJECTS } from "./data.js";
import MainContent from './components/interface/MainContent.jsx';

function App() {

  const [projects, setProjects] = useState(PROJECTS);
  const [selectedProject, setSelectedProject] = useState(projects[0]);
  const [isCreatingProject, setIsCreatingProject] = useState(false);

  function handleSelectedProject(project) {
    setSelectedProject(project);
    handleIsCreatingProject(false);
  }

  function handleIsCreatingProject(isCreating) {
    setIsCreatingProject(isCreating);
  }

  return (
    <>
      <main className='flex flex-row w-full'>
        <MenuBar
          projects={projects}
          selectedProject={selectedProject}
          handleSelectedProject={handleSelectedProject}
          handleIsCreatingProject={handleIsCreatingProject}
        />
        <MainContent selectedProject={selectedProject} isCreatingProject={isCreatingProject}/>
      </main>
    </>
  )
}

export default App
