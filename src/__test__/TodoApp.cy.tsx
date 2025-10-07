import { TodoApp } from "../components/TodoApp";
import "../index.css";

describe("<TodoApp />", () => {
  beforeEach(() => {
    cy.mount(<TodoApp />);
  });

  it("initial render with two default todos", () => {
    cy.get('[data-testid="todo-item"]').should("have.length", 2);
  });

  it("toggle todo to done and back to undo", () => {
    cy.get('[data-testid="todo-item"]')
      .contains('[data-testid="todo-title"]', "Plant tomatoes")
      .closest('[data-testid="todo-item"]')
      .within(() => {
        cy.get('[data-testid="todo-btn-toggle"]').should("have.text", "Done").click();
        cy.get('[data-testid="todo-btn-toggle"]').should("have.text", "Undo");

        cy.get('[data-testid="todo-btn-toggle"]').should("have.text", "Undo").click();
        cy.get('[data-testid="todo-btn-toggle"]').should("have.text", "Done");
      });
  });

  it("remove todo when done", () => {
    cy.get('[data-testid="todo-item"]')
      .contains('[data-testid="todo-title"]', "Water flowers")
      .parents('[data-testid="todo-item"]')
      .within(() => {
        cy.get('[data-testid="todo-btn-delete"]').should("not.be.disabled").click();
      });

    cy.get('[data-testid="todo-item"]').should("have.length", 1);
    cy.get('[data-testid="todo-title"]').contains("Water flowers").should("not.exist");
  });

  it("can not remove todo when undone", () => {
    cy.get('[data-testid="todo-item"]')
      .contains('[data-testid="todo-title"]', "Plant tomatoes")
      .parents('[data-testid="todo-item"]')
      .within(() => {
        cy.get('[data-testid="todo-btn-delete"]').should("be.disabled").click({ force: true });
      });

    cy.get('[data-testid="todo-item"]').contains("Plant tomatoes").should("exist");
  });
});
