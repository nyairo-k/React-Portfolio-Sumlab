import React, { useState } from "react";
import ProjectItem from "./ProjectItem";

function ProjectList(props) {


  const [searchTerm, setSearchTerm] = useState("");

  function handleSearchChange(event) {
    setSearchTerm(event.target.value);
  }

  // filter projects based on search
  const filteredProjects = props.projects.filter(function(project) {

    return project.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

  });

  return (
    <div className="card">
      <div className="card-body">

        <input
          className="form-control mb-4"
          placeholder="Search Projects"
          value={searchTerm}
          onChange={handleSearchChange}
        />

        {/* Render projects */}

        {filteredProjects.map(function(project, index) {

          return (
            <ProjectItem
              key={index}
              title={project.title}
              description={project.description}
            />
          );

        })}

      </div>
    </div>
  );
}

export default ProjectList;
