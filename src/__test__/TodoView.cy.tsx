import { TodoView } from "../components/TodoView";
import { Todo } from "../models/Todo";
import "../index.css";

describe("<TodoView />", () => {
  const mockTodo = new Todo("Test todo", "medium", "This is a test todo", false);

  beforeEach(() => {
    const toggleCompleted = cy.stub().as("toggleCompleted");
    const removeTodo = cy.stub().as("removeTodo");
    cy.mount(<TodoView todo={mockTodo} toggleCompleted={toggleCompleted} removeTodo={removeTodo} />);
  });

  it("renders todo with correct title, description, priority and status", () => {
    cy.get('[data-testid="todo-title"]').should("have.text", "Test todo");
    cy.get('[data-testid="todo-description"]').should("have.text", "This is a test todo");
    cy.get('[data-testid="todo-priority"]').should("have.text", "Medium");
    cy.get('[data-testid="todo-status"]').should("have.text", "Not completed");
    cy.get('[data-testid="todo-btn-toggle"]').should("have.text", "Done");
    cy.get('[data-testid="todo-btn-delete"]').should("have.text", "Delete");
  });

  it("uncompleted todo shows 'Done' button and disabled 'Delete' button", () => {
    cy.get('[data-testid="todo-btn-toggle"]').should("have.text", "Done");
    cy.get('[data-testid="todo-btn-delete"]').should("be.disabled");
    cy.get('[data-testid="todo-btn-delete"]').should("be.disabled").should("have.class", "opacity-75 cursor-not-allowed");
  });

  it("calls toggleCompleted when 'Done' ic clicked", () => {
    cy.get('[data-testid="todo-btn-toggle"]').should("have.text", "Done").click();
    cy.get("@toggleCompleted").should("have.been.calledOnce");
  });

  it("does not call removeTodo when 'Delete' is disabled", () => {
    cy.get('[data-testid="todo-btn-delete"]').should("have.text", "Delete").click({ force: true });
    cy.get("@removeTodo").should("not.have.been.called");
  });
});
