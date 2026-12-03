
export default function ProjectItem({ project, isSelected, handleClick }) {
    return (
        <button className={`
                flex flex-row items-center 
                gap-1.5 h-10.5 px-3 py-6 w-full 
                rounded-main cursor-pointer ${isSelected ? "bg-project-item-background" : undefined}`}
                onClick={handleClick}
        >
            <span className={`${isSelected ? 'bg-main' : `${project.color}`} h-2 w-2 shrink-0 rounded-full mr-2`} />
            <p className={`text-[14px] text-left ${isSelected ? 'font-(--weight-font-semibold) text-main' : "text-project-item-font"}`}>{project.title}</p>
            <p className="ml-auto shrink-0 text-title-menu-font text-[12px]">{project.tasks.length}</p>
        </button>
    )
}