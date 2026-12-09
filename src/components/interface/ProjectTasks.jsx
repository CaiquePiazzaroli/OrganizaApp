import Task from "../listItens/Task.jsx";
import { useState } from "react";

export default function ProjectTasks({ selectedProject, handleAddTask, handleToggleTask }) {

    const [enteredTask, setEnteredTask] = useState('');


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
                    <section className="p-8">
                        {
                            selectedProject.tasks.map(
                                task => <Task 
                                        key={task.descriptionTask} 
                                        task={task} 
                                        handleToggleTask={() => handleToggleTask(task.descriptionTask)}
                                    />
                            )
                        }
                    </section>
                </div>
                <div className="px-6 border rounded-md border-title-menu-font flex flex-row items-center justify-center gap-1">
                    <span className="text-4xl">+</span>
                    <input
                        type="text"
                        className=" grow text-2xl p-4 w-full"
                        onChange={(event) => setEnteredTask(event.target.value)}
                        value={enteredTask}
                    />
                    <button
                        onClick={() => handleAddTask(enteredTask)}
                        className="bg-main text-white text-left px-4 py-2 rounded-md flex w-30">
                        Add Task
                    </button>
                </div>
            </div>
        </section>
    )
}