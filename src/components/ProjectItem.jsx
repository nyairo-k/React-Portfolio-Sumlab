import React from "react";

function ProjectItem(props) {

  return (
    <div className="d-flex align-items-center mb-3">

      {/* placeholder icon box */}
      <div
        style={{
          width: "50px",
          height: "50px",
          border: "1px solid gray",
          marginRight: "15px"
        }}
      ></div>

      <div>
        <h5>{props.title}</h5>
        <p>{props.description}</p>
      </div>

    </div>
  );
}

export default ProjectItem;
