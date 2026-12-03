import MainButton from "../buttons/MainButton";

export default function ProjectForm() {
    return (
        <section>

            <section>
                <h2>Make room for your next idea.</h2>
                <h3>Create a project to keep your tasks together.</h3>
            </section>

            <section>
                <h3>Project Details</h3>
                <p>Start With a name, you can always change it</p>

                <form action="">

                    <div>
                        <label htmlFor="title">Project Title <span>*</span></label>
                        <input type="text" id="title" name="title" required></input>
                    </div>

                    <div>
                        <label htmlFor="description">Description <span>Optional</span></label>
                        <input type="text" id="description" name="description" required></input>
                    </div>

                    <div>
                        <button>Cancel</button>
                        <MainButton text="Create Project" handleCreating={''} />
                    </div>


                </form>
            </section>


        </section>
    )
}