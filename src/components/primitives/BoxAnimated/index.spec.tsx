import { render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { BoxAnimated } from "./index";

describe("BoxAnimated", () => {
  test("Component should render", () => {
    render(<BoxAnimated dataTestId="box-animated" />);
    expect(screen.getByTestId("box-animated")).toBeTruthy();
  });
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer.create(<BoxAnimated />).toJSON();
    expect(tree).toMatchSnapshot();
  });
});
