import Task from "../listItens/Task.jsx";

export default function ProjectTasks({ selectedProject }) {
    return (
        <section className="p-8">

            <div className="flex flex-row w-full items-center">
                <div className="grow">
                    <h1 className="text-4xl font-semibold">{selectedProject.title}</h1>
                    <h3 className="my-6 text-sub-profile">{selectedProject.description}</h3>
                </div>
                <div className="pl-1.5 p-2 rounded-full bg-background text-main">
                    progresso
                </div>
            </div>

            <div className="bg-background p-6 text-xs flex items-center rounded-md my-8">
                <div className="grow">
                    <p className="font-extrabold">A little close done</p>
                    <p className="mt-2">X of 6 tasks completed</p>
                </div>
                <div className="text-main font-extrabold">
                    <p>33%</p>
                </div>
            </div>

            <div>
                <div className="flex flex-row p-6">
                    <p className="grow font-extrabold text-xl">Tasks</p>
                    <p className="text-sm text-sub-profile">Keep it Simple. Keep it moving.</p>
                </div>
                <div>
                    <p className="p-8">
                        {selectedProject.tasks.map(
                            task => <Task key={task.descrptionTask} task={task} />
                        )}
                    </p>
                </div>
            </div>
        </section>
    )
}