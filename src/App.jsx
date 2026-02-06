import React, { useState } from "react";
import Header from "./components/Header";
import AddProjectForm from "./components/AddProjectForm";
import ProjectList from "./components/ProjectList";

function App() {

  const [projects, setProjects] = useState([
    { title: "Project 1", description: "Description of the project" },
    { title: "Project 2", description: "Description of the project" },
    { title: "Project 3", description: "Description of the project" }
  ]);

  function handleAddProject(title, description) {

    const newProject = {
      title: title,
      description: description
    };

    setProjects([...projects, newProject]);
  }

  return (
    <div className="container">

      <Header />

      <AddProjectForm onAddProject={handleAddProject} />

      <ProjectList projects={projects} />

    </div>
  );
}

export default App;
