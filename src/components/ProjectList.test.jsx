import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ProjectList from "./ProjectList";

test("renders project items", function () {
  var projects = [
    { title: "Project 1", description: "Desc 1" },
    { title: "Project 2", description: "Desc 2" }
  ];
  render(<ProjectList projects={projects} />);
  expect(screen.getByText("Project 1")).toBeInTheDocument();
  expect(screen.getByText("Project 2")).toBeInTheDocument();
});

test("filters projects when typing search", async function () {
  var projects = [
    { title: "React App", description: "Desc" },
    { title: "Vue App", description: "Desc" }
  ];
  render(<ProjectList projects={projects} />);
  var searchInput = screen.getByPlaceholderText("Search Projects");
  await userEvent.type(searchInput, "React");
  expect(screen.getByText("React App")).toBeInTheDocument();
});