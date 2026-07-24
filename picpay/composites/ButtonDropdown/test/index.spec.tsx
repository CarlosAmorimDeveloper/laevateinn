import { render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { ButtonDropdown } from "../ButtonDropdown";

describe("ButtonDropdown", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer.create(<ButtonDropdown />).toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("Component with error should be rendered", () => {
    render(<ButtonDropdown error="error" dataTestId="button-dropdown-error" />);
    expect(screen.getByTestId("button-dropdown-error")).toBeTruthy();
  });

  test("Component with assistiveText should be rendered", () => {
    render(
      <ButtonDropdown
        assistiveText="assistive"
        dataTestId="button-dropdown-assistive"
      />
    );
    expect(screen.getByTestId("button-dropdown-assistive")).toBeTruthy();
  });

  test("Component with children should be rendered", () => {
    render(<ButtonDropdown dataTestId="button-dropdown" />);
    expect(screen.getByTestId("button-dropdown")).toBeTruthy();
  });
});
