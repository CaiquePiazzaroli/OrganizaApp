import { useState } from "react";
import MainButton from "../buttons/MainButton";

export default function ProjectForm({ handleCreatingProject }) {

    const [titleProject, setTitleProject] = useState('');
    const [description, setDescription] = useState('');

    function handleSubmit(event) {
        event.preventDefault();

        const projectObject = {
            title: titleProject,
            color: "bg-blue-600",
            description: description,
            tasks: [],
        };

        handleCreatingProject(projectObject);
    }

    return (
        <section className="p-8 w-5xl">

            <section className="flex flex-col w-full">
                <h2 className="text-4xl font-semibold">Make room for your next idea.</h2>
                <h3 className="my-6 text-sub-profile">Create a project to keep your tasks together.</h3>
            </section>

            <section className="border p-8 rounded-xl border-gray-200">
                <h3 className="text-xl font-semibold mb-1.5">Project Details</h3>
                <p className="text-gray-500 mb-8">Start With a name, you can always change it</p>

                <form onSubmit={handleSubmit}>

                    <div className="flex flex-col mb-2">
                        <label htmlFor="title" className="mb-4">Project Title <span className="text-main">*</span></label>
                        <input
                            type="text"
                            id="title"
                            name="title"
                            required
                            className="text-2xl p-2 border border-gray-300 rounded-md"
                            onChange={(event) => setTitleProject(event.target.value)}
                            value={titleProject}
                        />
                    </div>

                    <div className="flex flex-col mb-2">
                        <label htmlFor="description" className="mb-4">Description <span className="text-xs text-gray-500">Optional</span></label>
                        <input
                            type="text"
                            id="description"
                            name="description"
                            className="text-2xl p-2 border border-gray-300 rounded-md"
                            onChange={(event) => setDescription(event.target.value)}
                            value={description}

                        />
                    </div>

                    <div className="flex justify-end gap-2">
                        <button className="p-2 border rounded-md border-gray-300 " type="button">Cancel</button>
                        <button
                            className="shrink bg-main text-white text-left px-4 py-2 rounded-md flex"
                        >
                            Create Project
                        </button>
                    </div>


                </form>
            </section>


        </section>
    )
}