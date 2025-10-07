describe("Todo app E2E", () => {
  beforeEach(() => {
    cy.clearLocalStorage().then(() => {
      cy.visit("http://localhost:5173/");
    });
  });

  it("save and load todo from localStorage", () => {
    const newTitle = "Clean house";
    const newPriority = "medium";
    const newDescription = "If there is time";

    cy.get("#title").type(newTitle);
    cy.get("#description").type(newDescription);
    cy.get("#priority").select(newPriority);

    cy.contains("button", "Add task").click();

    cy.get('[data-testid="todo-item"]').should("have.length", 3);
    cy.contains('[data-testid="todo-item"] h3', newTitle).should("exist");
  });

  it("sort tasks by completed", () => {
    cy.get('[data-testid="sort-selector"]').should("exist");
    cy.get("#sort").select("completed");
    cy.get('[data-testid="todo-item"]').first().should("contain.text", "Water flowers");
  });

  it("mark a todo as done and another as undone", () => {
    cy.contains('[data-testid="todo-item"], h3', "Plant tomatoes")
      .closest('[data-testid="todo-item"]')
      .within(() => {
        cy.contains("button", "Done").click();
        cy.contains("button", "Undo").should("exist");
      });

    cy.contains('[data-testid="todo-item"], h3', "Water flowers")
      .closest('[data-testid="todo-item"]')
      .within(() => {
        cy.contains("button", "Undo").click();
        cy.contains("button", "Done").should("exist");
      });
  });

  it("deleta a completed tast", () => {
    cy.contains('[data-testid="todo-item"], h3', "Water flowers")
      .closest('[data-testid="todo-item"]')
      .within(() => {
        cy.contains("button", "Delete").should("not.be.disabled").click();
      });

    cy.contains('[data-testid="todo-item"], h3', "Water flowers").should("not.exist");
  });

  it("persist todo after reload", () => {
    const newTitle = "Test localStorage";
    const newPriority = "high";
    const newDescription = "This todo should persist after reload";

    cy.get("#title").type(newTitle);
    cy.get("#description").type(newDescription);
    cy.get("#priority").select(newPriority);

    cy.contains("button", "Add task").click();

    cy.reload();

    cy.get('[data-testid="todo-item"]').should("have.length", 3);
    cy.contains('[data-testid="todo-item"], h3', "Test localStorage").should("exist");
  });

  it("should not add todo if title is missing", () => {
    const newPriority = "low";
    const newDescription = "Dont add a title";

    cy.get("#description").type(newDescription);
    cy.get("#priority").select(newPriority);

    cy.contains("button", "Add task").click();

    cy.get('[data-testid="todo-item"]').should("have.length", 2);
  });

  it("should not add todo if description is missing", () => {
    const newTitle = "Add only a title";
    const newPriority = "low";

    cy.get("#title").type(newTitle);
    cy.get("#priority").select(newPriority);

    cy.contains("button", "Add task").click();

    cy.get('[data-testid="todo-item"]').should("have.length", 2);
    cy.contains('[data-testid="todo-item"], h3', "Add only a title").should("not.exist");
  });

  it("should not add todo if required fields are empty", () => {
    cy.contains("button", "Add task").click();

    cy.get('[data-testid="todo-item"]').should("have.length", 2);
  });
});
