import { render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { ActivityIndicator } from "./index";

describe("ActivityIndicator", () => {
  test("Component should render", () => {
    render(<ActivityIndicator dataTestId="activity-indicator" />);
    expect(screen.getByTestId("activity-indicator")).toBeTruthy();
  });
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer.create(<ActivityIndicator />).toJSON();
    expect(tree).toMatchSnapshot();
  });
});
