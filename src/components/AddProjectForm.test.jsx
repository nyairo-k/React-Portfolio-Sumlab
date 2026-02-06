import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import AddProjectForm from "./AddProjectForm";

test("renders title input and button", function () {
  render(<AddProjectForm onAddProject={function(){}} />);
  var titleInput = screen.getByPlaceholderText("Title");
  var button = screen.getByText("Add");
  expect(titleInput).toBeInTheDocument();
  expect(button).toBeInTheDocument();
});

test("user can type and submit form", async function () {
  var mockAddProject = jest.fn();
  render(<AddProjectForm onAddProject={mockAddProject} />);
  
  var titleInput = screen.getByPlaceholderText("Title");
  var descriptionInput = screen.getByPlaceholderText("Description");
  var button = screen.getByText("Add");

  await userEvent.type(titleInput, "My Project");
  await userEvent.type(descriptionInput, "My Description");
  await userEvent.click(button);

  expect(mockAddProject).toHaveBeenCalled();
});