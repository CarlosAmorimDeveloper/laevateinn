import { render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { Box } from "./index";

describe("Box", () => {
  test("Component should render", () => {
    render(<Box dataTestId="simple-box" />);
    expect(screen.getByTestId("simple-box")).toBeTruthy();
  });
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer.create(<Box />).toJSON();
    expect(tree).toMatchSnapshot();
  });
});
