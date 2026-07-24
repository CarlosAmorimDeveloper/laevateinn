import { fireEvent, render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { ButtonFilter } from "../ButtonFilter";

describe("ButtonFilter", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(<ButtonFilter>ButtonFilter</ButtonFilter>)
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  it("Loading statement should be rendered", () => {
    render(<ButtonFilter loading dataTestId="button-filter-loading" />);
    expect(screen.getByTestId("button-filter-loading")).toBeTruthy();
  });

  it("Button Filter should be rendered", () => {
    render(<ButtonFilter dataTestId="button-filter" />);
    expect(screen.getByTestId("button-filter")).toBeTruthy();
  });

  it("Should test fire event", () => {
    const handleClick = jest.fn();
    render(
      <ButtonFilter onClick={handleClick} dataTestId="button-filter-click">
        Click on Me
      </ButtonFilter>
    );
    fireEvent.click(screen.getByTestId("button-filter-click"));
    expect(handleClick).toHaveBeenCalled();
  });
});
