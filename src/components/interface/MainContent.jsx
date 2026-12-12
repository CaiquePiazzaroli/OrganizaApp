import NavigationBar from "./NavigationBar.jsx";
import ProjectTasks from "./ProjectTasks.jsx";
import ProjectForm from "./ProjectForm.jsx";

export default function MainContent({ selectedProject, isCreatingProject, handleAddTask, handleToggleTask, handleCreatingProject }) {
    return (
        <section className="grow">
            <NavigationBar />
            {
                isCreatingProject ?  
                    <ProjectForm handleCreatingProject={handleCreatingProject}/> : 
                    <ProjectTasks 
                        handleAddTask={handleAddTask} 
                        selectedProject={selectedProject} 
                        handleToggleTask={handleToggleTask}
                    /> 
            }
        </section>
    )
}