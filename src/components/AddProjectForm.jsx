import React, { useState } from "react";

function AddProjectForm(props) {

  // state for form inputs
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    // send data back to parent
    props.onAddProject(title, description);

    // clear inputs
    setTitle("");
    setDescription("");
  }

  function handleTitleChange(event) {
    setTitle(event.target.value);
  }

  function handleDescriptionChange(event) {
    setDescription(event.target.value);
  }

  return (
    <div className="card mb-4">
      <div className="card-body">

        <h4>Add Project</h4>

        <form onSubmit={handleSubmit}>

          <div className="mb-3">
            <input
              className="form-control"
              value={title}
              placeholder="Title"
              onChange={handleTitleChange}
            />
          </div>

          <div className="mb-3">
            <textarea
              className="form-control"
              value={description}
              placeholder="Description"
              onChange={handleDescriptionChange}
            />
          </div>

          <button className="btn btn-primary">Add</button>

        </form>

      </div>
    </div>
  );
}

export default AddProjectForm;
