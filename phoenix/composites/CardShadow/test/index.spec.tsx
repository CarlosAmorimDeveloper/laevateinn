import { render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { CardShadow } from "../CardShadow";

describe("CardShadow", () => {
  test("Component should render", () => {
    render(<CardShadow dataTestId="card-shadow" />);
    expect(screen.getByTestId("card-shadow")).toBeTruthy();
  });
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer.create(<CardShadow />).toJSON();
    expect(tree).toMatchSnapshot();
  });
});
