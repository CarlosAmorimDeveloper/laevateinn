import { render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { Skeleton } from "./index";

describe("Skeleton", () => {
  test("Component should render", () => {
    render(<Skeleton dataTestId="skeleton" />);
    expect(screen.getByTestId("skeleton")).toBeTruthy();
  });
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer.create(<Skeleton />).toJSON();
    expect(tree).toMatchSnapshot();
  });
});
