import NavigationBar from "./NavigationBar.jsx";
import ProjectTasks from "./ProjectTasks.jsx";
import ProjectForm from "./ProjectForm.jsx";

export default function MainContent({ selectedProject, isCreatingProject, handleAddTask }) {
    return (
        <section className="grow">
            <NavigationBar />
            {
                isCreatingProject ?  
                    <ProjectForm /> : 
                    <ProjectTasks 
                        handleAddTask={handleAddTask} 
                        selectedProject={selectedProject} 
                    /> 
            }
        </section>
    )
}