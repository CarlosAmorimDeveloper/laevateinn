import { render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { Card } from "../Card";

describe("Card", () => {
  test("Component should render", () => {
    render(<Card dataTestId="card" />);
    expect(screen.getByTestId("card")).toBeTruthy();
  });
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer.create(<Card />).toJSON();
    expect(tree).toMatchSnapshot();
  });
});
