import { SortTodos } from "../components/SortTodos";
import "../index.css";

describe("<SortTodos />", () => {
  const sortOption = "default";

  beforeEach(() => {
    const setSortOption = cy.stub().as("setSortOption");
    cy.mount(<SortTodos sortOption={sortOption} setSortOption={setSortOption} />);
  });

  it("renders", () => {
    cy.get('[data-testid="label-sort"]').should("have.attr", "for", "sort");
    cy.get('[data-testid="sort-selector"]').should("exist");
  });

  it("contains all sorting options", () => {
    const options = [
      { value: "default", label: "Default" },
      { value: "notCompleted", label: "Status: Not done - Completed" },
      { value: "completed", label: "Status: Completed - Not done" },
      { value: "priorityLow", label: "Priority: Low - High" },
      { value: "priorityHigh", label: "Priority: High - Low" },
      { value: "title", label: "Title: A-Z" },
    ];

    cy.get('[data-testid="sort-selector"]')
      .find("option")
      .should("have.length", options.length)
      .each(($option, index) => {
        expect($option).to.have.value(options[index].value);
        expect($option).to.contain.text(options[index].label);
      });
  });

  it("calls setSortOption when user selects a new option", () => {
    cy.get('[data-testid="sort-selector"]').select("priorityHigh");
    cy.get("@setSortOption").should("have.been.calledOnceWith", "priorityHigh");
  });
});
