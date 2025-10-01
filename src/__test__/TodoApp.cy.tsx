import { TodoApp } from "../components/TodoApp";
import "../index.css";

describe("<TodoApp />", () => {
  beforeEach(() => {
    cy.mount(<TodoApp />);
  });

  it("initial render with two default todos", () => {
    cy.get(".todo-item").should("have.length", 2);
  });

});
