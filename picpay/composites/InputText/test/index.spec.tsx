import { render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { InputText } from "../InputText";

describe("InputText", () => {
  test("Component should be rendered", () => {
    render(<InputText placeholder="Digite seu nome" dataTestId="input-text" />);
    expect(screen.getByTestId("input-text")).toBeTruthy();
  });

  //todo
  // test("Functions should be rendered", () => {
  //   const onChange = jest.fn();
  //   const onFocus = jest.fn();
  //   const onBlur = jest.fn();

  //   render(
  //     <InputText
  //       placeholder="Digite seu nome"
  //       value="value"
  //       onChange={onChange}
  //       onFocus={onFocus}
  //       onBlur={onBlur}
  //       dataTestId="input-text-functions"
  //     />
  //   );
  //   expect(screen.getByTestId("input-text-functions")).toBeTruthy();
  // });

  test("Values should be matching", () => {
    const tree = renderer.create(
      <InputText placeholder="Digite seu nome" value="value" />
    ).root;
    expect(tree.props).toMatchObject({
      placeholder: "Digite seu nome",
      value: "value",
    });
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(<InputText placeholder="Digite seu nome" />)
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
