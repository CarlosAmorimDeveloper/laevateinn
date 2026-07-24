import { render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { InputVerify } from "../InputVerify";

describe("InputVerify", () => {
  test("Component should be rendered", () => {
    render(
      <InputVerify placeholder="Digite seu nome" dataTestId="input-verify" />
    );
    expect(screen.getByTestId("input-verify")).toBeTruthy();
  });

  //todo
  // test("Functions should be rendered", () => {
  //   const onChange = jest.fn();
  //   const onFocus = jest.fn();
  //   const onBlur = jest.fn();

  //   render(
  //     <InputVerify
  //       placeholder="Digite seu nome"
  //       value="value"
  //       onChange={onChange}
  //       onFocus={onFocus}
  //       onBlur={onBlur}
  //       dataTestId="input-verify-functions"
  //     />
  //   );
  //   expect(screen.getByTestId("input-verify-functions")).toBeTruthy();
  // });

  test("Values should be matching", () => {
    const tree = renderer.create(
      <InputVerify
        placeholder="Digite seu nome"
        value="value"
        dataTestId="input-verify"
      />
    ).root;
    expect(tree.props).toMatchObject({
      placeholder: "Digite seu nome",
      value: "value",
      dataTestId: "input-verify",
    });
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(<InputVerify placeholder="Digite seu nome" />)
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
