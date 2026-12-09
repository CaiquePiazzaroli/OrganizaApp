import MainButton from "../buttons/MainButton.jsx";
import SectionTitle from "../titles/SectionTitle.jsx";
import ProjectItem from "../listItens/ProjectItem.jsx";

export default function MenuBar({
    projects,
    selectedProject,
    handleSelectedProjectTitle,
    handleIsCreatingProject
}) {

    return (
        <aside className="bg-background w-65 pt-8 py-8 px-4 flex flex-col h-full">

            <section className="flex items-center mb-10.5">
                <span className="bg-main w-8 h-8 flex items-center justify-center rounded-main mr-3.5">
                    <img src="src\assets\check-mark.svg" className="w-6 h-6" />
                </span>
                <p className="text-[26px] font-(--weight-font-semibold) text-font-main">Organiza</p>
            </section>

            <section className="mb-6">
                <SectionTitle text="PERSONAL WORKSPACE" />
                <MainButton text="Create Project" handleClick={() => handleIsCreatingProject(true)} />
            </section>

            <section className="grow">
                <SectionTitle text="MY PROJECTS" />
                {
                    projects.length > 0 ?
                        projects.map(
                            project => <ProjectItem
                                key={project.title}
                                project={project}
                                isSelected={selectedProject.title === project.title}
                                handleClick={() => handleSelectedProjectTitle(project.title)}
                            />
                        )
                        :
                        "No projects"
                }
            </section>

            <section className="border-t-2 border-border-profile flex items-center gap-2 pt-8">
                <span className="bg-profile h-10 w-10 rounded-full flex items-center justify-center text-content-profile">
                    B
                </span>
                <div className="grow">
                    <p className="text-name-profile font-medium">Jame Davis</p>
                    <p className="text-sub-profile">Personal account</p>
                </div>
            </section>
        </aside>
    )

}