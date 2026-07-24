import { fireEvent, render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { Button } from "../Button";

describe("Button", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <Button href="://" isNextJs={false}>
          Button
        </Button>
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  it("Statement isNextJs should be rendered", () => {
    render(<Button isNextJs href="://" dataTestId="button-is-next-js" />);
    expect(screen.getAllByTestId("button-is-next-js")).toBeTruthy();
  });

  it("Statement isNextJs should not be rendered", () => {
    render(
      <Button isNextJs={false} href="://" dataTestId="button-not-next-js" />
    );
    expect(screen.getAllByTestId("button-not-next-js")).toBeTruthy();
  });

  it("Should test fire event", () => {
    const handleClick = jest.fn();
    render(
      <Button isNextJs={false} href="://" onClick={handleClick}>
        Click on Me
      </Button>
    );
    fireEvent.click(screen.getByText("Click on Me"));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
