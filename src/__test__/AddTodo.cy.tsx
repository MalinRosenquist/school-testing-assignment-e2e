import { AddTodo } from "../components/AddTodo";
import "../index.css";

describe("<AddTodo />", () => {
  beforeEach(() => {
    const addTodoMock = cy.stub().as("addTodo");
    cy.mount(<AddTodo addTodo={addTodoMock} />);
  });

  it("renders form with correct labels and form fields", () => {
    cy.contains("Add new todo").should("exist");

    cy.get('[data-testid="label-title"]').should("have.attr", "for", "title");
    cy.get("#title").should("exist");

    cy.get('[data-testid="label-description"]').should("have.attr", "for", "description");
    cy.get("#description").should("exist");

    cy.get('[data-testid="label-priority"]').should("have.attr", "for", "priority");
    cy.get("#priority").should("exist");

    cy.get('[data-testid="submit-btn"]').should("contain", "Add task");
  });

  it("shows default value on first render", () => {
    cy.get("#title").should("have.value", "");
    cy.get("#description").should("have.value", "");
    cy.get("#priority").should("have.value", "low");
  });

  it("allows selecting all priority alternatives", () => {
    cy.get("#priority").select("low").should("have.value", "low");
    cy.get("#priority").select("medium").should("have.value", "medium");
    cy.get("#priority").select("high").should("have.value", "high");
  });

  it("updates form fields on user interaction", () => {
    cy.get("#title").type("Test todo").should("have.value", "Test todo");
    cy.get("#description").type("Testing user interaction").should("have.value", "Testing user interaction");
    cy.get("#priority").select("High").should("have.value", "high");

    cy.get(".btn").click();
    cy.get("@addTodo").should("have.been.calledOnce").and("have.been.calledWithMatch", {
      title: "Test todo",
      description: "Testing user interaction",
      priority: "high",
      completed: false,
    });
  });

  it("should not submit form if only title is filled", () => {
    cy.get("#title").type("Only title");
    cy.get(".btn").click();
    cy.get("@addTodo").should("not.have.been.called");
  });

  it("should not submit form if only description is filled", () => {
    cy.get("#description").type("Only description");
    cy.get(".btn").click();
    cy.get("@addTodo").should("not.have.been.called");
  });

  it("should not submit form if all inputs are empty", () => {
    cy.get(".btn").click();
    cy.get("@addTodo").should("not.have.been.called");
  });

  it("clears form fields after submit", () => {
    cy.get("#title").type("New Task");
    cy.get("#description").type("Fields chould be cleared");
    cy.get("#priority").select("Medium");

    cy.get(".btn").click();

    cy.get("#title").should("have.value", "");
    cy.get("#description").should("have.value", "");
    cy.get("#priority").should("have.value", "low");
  });
});
