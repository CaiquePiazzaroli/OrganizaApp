import Task from "../listItens/Task.jsx";

export default function ProjectTasks({ selectedProject }) {
    return(
        <section>
            <h2>{selectedProject.title}</h2>
            <h3>{selectedProject.description}</h3>

            <div>
                {selectedProject.tasks.map(
                    task => <Task key={task.descrptionTask} task={task} />
                )}
            </div>
        </section>
    )
}