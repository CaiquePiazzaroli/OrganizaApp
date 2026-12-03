import NavigationBar from "./NavigationBar.jsx";
import ProjectTasks from "./ProjectTasks.jsx";
import ProjectForm from "./ProjectForm.jsx";

export default function MainContent({ selectedProject, isCreatingProject }) {
    return (
        <section>
            <NavigationBar />
            {isCreatingProject ?  <ProjectForm /> : <ProjectTasks selectedProject={selectedProject} /> }
        </section>
    )
}