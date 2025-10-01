import { TodoApp } from "../components/TodoApp";
import "../index.css";

describe("<TodoApp />", () => {
  beforeEach(() => {
    cy.mount(<TodoApp />);
  });

  it("initial render with two default todos", () => {
    cy.get(".todo-item").should("have.length", 2);
  });

  it("toggle todo to done and back to undo", () => {
    cy.get(".todo-item")
      .contains("h3", "Plant tomatoes")
      .closest(".todo-item")
      .within(() => {
        cy.contains("button", "Done").click();
        cy.contains("button", "Undo").should("exist");

        cy.contains("button", "Undo").click();
        cy.contains("button", "Done").should("exist");
      });
  });

  it("remove todo when done", () => {
    cy.contains(".todo-item h3", "Water flowers")
      .closest(".todo-item")
      .within(() => {
        cy.contains("button", "Delete").should("not.be.disabled").click();
      });

    cy.get(".todo-item").should("have.length", 1);
    cy.get(".todo-item").contains("h3", "Water flowers").should("not.exist");
  });

  it("can not remove todo when undone", () => {
    cy.contains(".todo-item h3", "Plant tomatoes")
      .closest(".todo-item")
      .within(() => {
        cy.contains("button", "Delete").should("be.disabled").click({ force: true });
      });

    cy.contains(".todo-item h3", "Plant tomatoes").should("exist");
  });
});
