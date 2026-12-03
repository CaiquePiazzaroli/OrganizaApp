export default function Task({ task }) {


    return (
        <div>
            <input type="checkbox" id={`${task.descrptionTask}`} name="termos" value="sim" />
            <label htmlFor={`${task.descrptionTask}`}>{task.descrptionTask}</label>
        </div>
    )


}