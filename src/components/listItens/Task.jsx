export default function Task({ task, handleToggleTask }) {
    return (
        <div 
            className="py-4 border-b-2 border-background">
            <input  
                className="mr-2" 
                type="checkbox" 
                id={`${task.descriptionTask}`} 
                name="termos"
                key={task.descriptionTask} 
                checked={task.done}
                onChange={handleToggleTask}
            />
            <label 
                htmlFor={`${task.descriptionTask}`}>
                    {task.descriptionTask}
            </label>
        </div>
    )
}