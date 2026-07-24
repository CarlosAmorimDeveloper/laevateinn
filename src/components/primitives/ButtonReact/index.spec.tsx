import { fireEvent, render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { ButtonReact } from "./index";

describe("ButtonReact", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer.create(<ButtonReact />).toJSON();
    expect(tree).toMatchSnapshot();
  });

  it("Should test fire event", () => {
    const handleClick = jest.fn();
    render(<ButtonReact onClick={handleClick}>Click on Me</ButtonReact>);
    fireEvent.click(screen.getByText("Click on Me"));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
