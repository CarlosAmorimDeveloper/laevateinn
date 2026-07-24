import { render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { Input } from "./index";

describe("Input", () => {
  test("Component should be rendered", () => {
    render(<Input placeholder="Digite seu nome" dataTestId="input" />);
    expect(screen.getByTestId("input")).toBeTruthy();
  });

  test("Values should be matching", () => {
    const tree = renderer.create(
      <Input placeholder="Digite seu nome" value="value" dataTestId="input" />
    ).root;
    expect(tree.props).toMatchObject({
      placeholder: "Digite seu nome",
      value: "value",
    });
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(<Input placeholder="Digite seu nome" />)
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
