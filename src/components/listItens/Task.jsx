export default function Task({ task }) {


    return (
        <div className="py-4 border-b-2 border-background">
            <input  className="mr-2" type="checkbox" id={`${task.descrptionTask}`} name="termos" value="sim" />
            <label htmlFor={`${task.descrptionTask}`}>{task.descrptionTask}</label>
        </div>
    )


}