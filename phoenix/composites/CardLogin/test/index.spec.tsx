import { render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { CardLogin } from "../CardLogin";

describe("CardLogin", () => {
  test("Component should render", () => {
    render(<CardLogin dataTestId="card-login" />);
    expect(screen.getByTestId("card-login")).toBeTruthy();
  });
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer.create(<CardLogin />).toJSON();
    expect(tree).toMatchSnapshot();
  });
});
